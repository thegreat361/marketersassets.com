import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "npm:@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
}

const TIER_RANK: Record<string, number> = { starter: 1, pro: 2, elite: 3, agency: 4 }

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

// ─────────────────────────────────────────────────────────────────────────────
// SOVEREIGN NLP PARSER — no external AI dependency
// Extracts structured lead data from free-text in any language.
// ─────────────────────────────────────────────────────────────────────────────

function detectLanguage(text: string): string {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length
  const chineseChars = (text.match(/[\u4E00-\u9FFF]/g) || []).length
  const hindiChars = (text.match(/[\u0900-\u097F]/g) || []).length
  const hebrewChars = (text.match(/[\u05D0-\u05FF]/g) || []).length
  const russianChars = (text.match(/[\u0400-\u04FF]/g) || []).length
  const japaneseChars = (text.match(/[\u3040-\u30FF]/g) || []).length
  const koreanChars = (text.match(/[\uAC00-\uD7AF]/g) || []).length
  const total = text.replace(/\s/g, "").length || 1

  if (arabicChars / total > 0.15) {
    const gulfKeywords = /إمارات|دبي|أبوظبي|السعودية|قطر|الكويت|البحرين|خليج/i
    return gulfKeywords.test(text) ? "ar-AE" : "ar-SA"
  }
  if (chineseChars / total > 0.15) return "zh-CN"
  if (japaneseChars / total > 0.15) return "ja-JP"
  if (koreanChars / total > 0.15) return "ko-KR"
  if (hindiChars / total > 0.15) return "hi-IN"
  if (hebrewChars / total > 0.15) return "he-IL"
  if (russianChars / total > 0.15) return "ru-RU"

  const lower = text.toLowerCase()
  if (/\b(bonjour|merci|je|nous|vous|avec|pour)\b/.test(lower)) return "fr-FR"
  if (/\b(hola|gracias|necesito|quiero|buenos|como)\b/.test(lower)) return "es-ES"
  if (/\b(obrigado|preciso|quero|nosso|como|ola)\b/.test(lower)) return "pt-BR"
  if (/\b(danke|ich|wir|sie|bitte|guten|wie)\b/.test(lower)) return "de-DE"
  if (/\b(ciao|grazie|voglio|siamo|come|buongiorno)\b/.test(lower)) return "it-IT"
  if (/\b(teşekkür|merhaba|evet|hayır|nasıl)\b/.test(lower)) return "tr-TR"
  if (/\b(terima|kasih|saya|kami|bagaimana|halo)\b/.test(lower)) return "id-ID"
  if (/\b(شکریہ|سلام|کیسے|آپ|میں)\b/.test(text)) return "ur-PK"

  return "en-US"
}

function extractEmail(text: string): string {
  const m = text.match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/)
  return m ? m[0] : ""
}

function extractPhone(text: string): string {
  const m = text.match(/(?:\+?\d[\d\s\-().]{6,}\d)/)
  return m ? m[0].trim() : ""
}

function extractName(text: string): string {
  const patterns = [
    /my name is ([A-Z][a-z]+(?: [A-Z][a-z]+)*)/i,
    /i(?:'m| am) ([A-Z][a-z]+(?: [A-Z][a-z]+)*)/i,
    /اسمي ([^\s،,]+(?:\s[^\s،,]+)?)/i,
    /أنا ([^\s،,]+(?:\s[^\s،,]+)?)/i,
    /this is ([A-Z][a-z]+(?: [A-Z][a-z]+)*)/i,
    /(?:speaking|calling|calling from)[,:\s]+([A-Z][a-z]+(?: [A-Z][a-z]+)*)/i,
  ]
  for (const p of patterns) {
    const m = text.match(p)
    if (m) return m[1].trim()
  }
  return ""
}

function scoreSentiment(text: string): number {
  const pos = /\b(great|excellent|amazing|wonderful|fantastic|love|perfect|happy|good|pleased|interested|excited|كامل|رائع|ممتاز|جيد|مهتم|سعيد)\b/gi
  const neg = /\b(bad|terrible|awful|horrible|hate|angry|frustrated|disappointed|issue|problem|complaint|مشكلة|سيء|غاضب|محبط)\b/gi
  const posCount = (text.match(pos) || []).length
  const negCount = (text.match(neg) || []).length
  const raw = 0.5 + (posCount * 0.1) - (negCount * 0.12)
  return Math.min(1, Math.max(0, Math.round(raw * 100) / 100))
}

function buildSummary(text: string, lang: string): string {
  const clean = text.replace(/\s+/g, " ").trim()
  if (clean.length <= 200) return clean
  return clean.slice(0, 197) + "..."
}

function buildReply(name: string, lang: string, summary: string): string {
  const greetName = name ? `, ${name}` : ""

  const replies: Record<string, string> = {
    "ar-SA": `شكراً لتواصلك${greetName}. لقد استلمنا استفسارك وسيتواصل معك أحد المختصين في أقرب وقت ممكن.`,
    "ar-AE": `شكراً على تواصلك${greetName}. استلمنا استفسارك وسنرد عليك في أقرب وقت.`,
    "fr-FR": `Merci de nous avoir contactés${greetName}. Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais.`,
    "es-ES": `Gracias por contactarnos${greetName}. Hemos recibido su consulta y nos pondremos en contacto con usted a la brevedad posible.`,
    "pt-BR": `Obrigado por entrar em contato${greetName}. Recebemos sua mensagem e retornaremos em breve.`,
    "de-DE": `Vielen Dank für Ihre Kontaktaufnahme${greetName}. Wir haben Ihre Anfrage erhalten und werden uns baldmöglichst bei Ihnen melden.`,
    "it-IT": `Grazie per averci contattato${greetName}. Abbiamo ricevuto la sua richiesta e la ricontatteremo al più presto.`,
    "zh-CN": `感谢您的联系${greetName}。我们已收到您的询问，将尽快与您联系。`,
    "ja-JP": `お問い合わせありがとうございます${greetName}。ご連絡を受け付けました。担当者より折り返しご連絡いたします。`,
    "ko-KR": `연락 주셔서 감사합니다${greetName}. 문의를 접수했으며 빠른 시일 내에 연락 드리겠습니다.`,
    "hi-IN": `संपर्क करने के लिए धन्यवाद${greetName}। हमने आपकी पूछताछ प्राप्त की है और जल्द ही आपसे संपर्क करेंगे।`,
    "ru-RU": `Спасибо за обращение${greetName}. Мы получили Ваш запрос и свяжемся с Вами в ближайшее время.`,
    "tr-TR": `Bizimle iletişime geçtiğiniz için teşekkürler${greetName}. Talebinizi aldık ve en kısa sürede size geri dönüş yapacağız.`,
    "id-ID": `Terima kasih telah menghubungi kami${greetName}. Kami telah menerima pertanyaan Anda dan akan segera menghubungi Anda.`,
    "he-IL": `תודה שפנית אלינו${greetName}. קיבלנו את פנייתך ונחזור אליך בהקדם האפשרי.`,
  }

  return replies[lang] || `Thank you for reaching out${greetName}. We have received your inquiry and will be in touch shortly.`
}

function parseInquiry(text: string, callerId?: string) {
  const lang = detectLanguage(text)
  const name = extractName(text)
  const email = extractEmail(text)
  const phone = extractPhone(text) || callerId || ""
  const sentiment = scoreSentiment(text)
  const summary = buildSummary(text, lang)
  const reply = buildReply(name, lang, summary)

  return { customer_name: name, customer_email: email, customer_phone: phone, detected_language: lang, job_description: summary, sentiment, suggested_reply: reply }
}

// ─────────────────────────────────────────────────────────────────────────────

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

      const parsed = parseInquiry(text, caller_id)

      const { data: langRow } = await supabase
        .from("languages")
        .select("id")
        .eq("iso_code", parsed.detected_language)
        .maybeSingle()

      const { data: lead, error: insertError } = await supabase
        .from("ai_leads")
        .insert({
          user_id: user.id,
          language_id: langRow?.id ?? null,
          customer_name: parsed.customer_name,
          customer_email: parsed.customer_email,
          customer_phone: parsed.customer_phone,
          source: "ai_chat",
          ai_summary: parsed.job_description,
          sentiment_score: parsed.sentiment,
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
