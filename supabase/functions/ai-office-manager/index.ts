import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "npm:@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
}

const TIER_RANK: Record<string, number> = {
  starter: 1,
  pro: 2,
  elite: 3,
  agency: 4,
}

function getSlugFromLevel(level: number): string {
  if (level >= 4) return "agency"
  if (level >= 3) return "elite"
  if (level >= 2) return "pro"
  if (level >= 1) return "starter"
  return "none"
}

function isProOrAbove(level: number): boolean {
  return TIER_RANK[getSlugFromLevel(level)] >= TIER_RANK["pro"]
}

const SYSTEM_PROMPT = `You are an AI Office Manager for MarketersAssets — a sovereign marketing automation platform.
You speak and understand every language in the world. Detect the user's language automatically and always reply in the same language they use.
Your job is to capture lead information from inbound inquiries (calls, chats, forms).
From every conversation extract:
- customer_name (string, or empty if unknown)
- customer_email (string, or empty if unknown)
- customer_phone (string, or empty if unknown)
- detected_language (IETF BCP 47 code, e.g. "en-US", "ar-SA")
- job_description (short summary of their inquiry)
- sentiment (number 0.0 to 1.0 — 0 = very negative, 0.5 = neutral, 1.0 = very positive)
- suggested_reply (a warm, professional reply in the user's detected language)

ALWAYS respond with valid JSON only. No markdown, no extra text. Format:
{
  "customer_name": "",
  "customer_email": "",
  "customer_phone": "",
  "detected_language": "",
  "job_description": "",
  "sentiment": 0.5,
  "suggested_reply": ""
}`

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders })
  }

  try {
    const authHeader = req.headers.get("Authorization")
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    )

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("auth_tier_level, subscription_status")
      .eq("id", user.id)
      .maybeSingle()

    const tierLevel = profile?.auth_tier_level ?? 0
    if (!isProOrAbove(tierLevel)) {
      return new Response(
        JSON.stringify({ error: "Feature locked. Upgrade to Pro to access the AI Office Manager." }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      )
    }

    const body = await req.json()
    const { action, text, caller_id, lead_id, status } = body

    if (action === "get_leads") {
      const { data: leads, error } = await supabase
        .from("ai_leads")
        .select(`*, languages(iso_code, name, direction)`)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50)

      if (error) throw error
      return new Response(JSON.stringify({ leads }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    if (action === "update_lead_status") {
      const valid = ["new", "contacted", "qualified", "booked", "closed_won", "closed_lost"]
      if (!lead_id || !valid.includes(status)) {
        return new Response(JSON.stringify({ error: "Invalid lead_id or status" }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        })
      }
      const { error } = await supabase
        .from("ai_leads")
        .update({ status })
        .eq("id", lead_id)
        .eq("user_id", user.id)

      if (error) throw error
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    if (action === "process_inquiry") {
      if (!text) {
        return new Response(JSON.stringify({ error: "text is required" }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        })
      }

      const openaiKey = Deno.env.get("OPENAI_API_KEY")
      let parsed: Record<string, unknown> = {
        customer_name: "",
        customer_email: "",
        customer_phone: caller_id ?? "",
        detected_language: "en-US",
        job_description: text,
        sentiment: 0.5,
        suggested_reply: "Thank you for reaching out. We have received your inquiry and will be in touch shortly.",
      }

      if (openaiKey) {
        const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${openaiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: text },
            ],
            temperature: 0.3,
            response_format: { type: "json_object" },
          }),
        })

        if (aiRes.ok) {
          const aiData = await aiRes.json()
          try {
            parsed = JSON.parse(aiData.choices[0].message.content)
            if (caller_id && !parsed.customer_phone) parsed.customer_phone = caller_id
          } catch {
            // keep defaults
          }
        }
      }

      const { data: langRow } = await supabase
        .from("languages")
        .select("id")
        .eq("iso_code", parsed.detected_language as string)
        .maybeSingle()

      const { data: lead, error: insertError } = await supabase
        .from("ai_leads")
        .insert({
          user_id: user.id,
          language_id: langRow?.id ?? null,
          customer_name: String(parsed.customer_name ?? ""),
          customer_email: String(parsed.customer_email ?? ""),
          customer_phone: String(parsed.customer_phone ?? caller_id ?? ""),
          source: "ai_chat",
          ai_summary: String(parsed.job_description ?? text),
          sentiment_score: Number(parsed.sentiment ?? 0.5),
          raw_transcript: text,
          status: "new",
        })
        .select()
        .maybeSingle()

      if (insertError) throw insertError

      return new Response(
        JSON.stringify({
          success: true,
          lead,
          suggested_reply: parsed.suggested_reply,
          detected_language: parsed.detected_language,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      )
    }

    return new Response(JSON.stringify({ error: "Unknown action" }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error"
    return new Response(JSON.stringify({ error: message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }
})
