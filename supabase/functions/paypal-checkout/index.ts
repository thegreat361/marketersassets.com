import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const PAYPAL_CLIENT_ID = "AbGxElcYVpXNjDf3KgmkjLz9At4f1nkWVexwbmyglSQMhsGfiODcrzadtESGaZ6zv7gIsJAzHZu-RGJ-";
const PAYPAL_CLIENT_SECRET = "EHgCt4iEPPPLvHZgFR-MI-9hwLiHwhzEuhs4pavqJ5oHMMV4tbF_W8T12i8xcIaVkvXVzPopUhEPtRUk";
const PAYPAL_BASE_URL = "https://api-m.paypal.com";

const PLANS: Record<string, { name: string; amount: string; type: "subscription" | "one_time" }> = {
  starter: { name: "Starter Plan", amount: "120.00", type: "subscription" },
  pro: { name: "Pro Plan", amount: "179.00", type: "subscription" },
  elite: { name: "Elite Plan", amount: "220.00", type: "subscription" },
  agency: { name: "Agency Plan", amount: "500.00", type: "subscription" },
  source_code: { name: "Source Code Package", amount: "499.00", type: "one_time" },
  hosted_ownership: { name: "Hosted + Ownership", amount: "999.00", type: "one_time" },
  lifetime_enterprise: { name: "Lifetime Enterprise", amount: "1999.00", type: "one_time" },
};

async function getPayPalAccessToken(): Promise<string> {
  const credentials = btoa(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`);
  const response = await fetch(`${PAYPAL_BASE_URL}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error(`PayPal token error: ${err}`);
  }
  const data = await response.json();
  return data.access_token;
}

async function createOrder(planId: string, accessToken: string): Promise<any> {
  const plan = PLANS[planId];
  if (!plan) throw new Error(`Unknown plan: ${planId}`);

  const response = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: plan.amount,
          },
          description: plan.name,
        },
      ],
      application_context: {
        brand_name: "MarketersAssets",
        landing_page: "NO_PREFERENCE",
        user_action: "PAY_NOW",
        return_url: "https://marketersassets.com/success",
        cancel_url: "https://marketersassets.com/",
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`PayPal create order error: ${err}`);
  }
  return response.json();
}

async function captureOrder(paypalOrderId: string, accessToken: string): Promise<any> {
  const response = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders/${paypalOrderId}/capture`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error(`PayPal capture error: ${err}`);
  }
  return response.json();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const url = new URL(req.url);
    const path = url.pathname.replace(/^\/paypal-checkout/, "");

    if (req.method === "POST" && path === "/create-order") {
      const { planId, userId } = await req.json();

      if (!planId || !PLANS[planId]) {
        return new Response(JSON.stringify({ error: "Invalid plan" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const accessToken = await getPayPalAccessToken();
      const order = await createOrder(planId, accessToken);

      const plan = PLANS[planId];
      await supabase.from("orders").insert({
        user_id: userId || null,
        paypal_order_id: order.id,
        plan_id: planId,
        plan_name: plan.name,
        plan_type: plan.type,
        amount: parseFloat(plan.amount),
        currency: "USD",
        status: "pending",
      });

      return new Response(JSON.stringify({ orderId: order.id }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (req.method === "POST" && path === "/capture-order") {
      const { paypalOrderId, userId } = await req.json();

      if (!paypalOrderId) {
        return new Response(JSON.stringify({ error: "Missing paypalOrderId" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const accessToken = await getPayPalAccessToken();
      const capture = await captureOrder(paypalOrderId, accessToken);

      const captureUnit = capture.purchase_units?.[0]?.payments?.captures?.[0];
      const captureId = captureUnit?.id || "";
      const captureStatus = captureUnit?.status || "";
      const payerEmail = capture.payer?.email_address || "";
      const payerName = `${capture.payer?.name?.given_name || ""} ${capture.payer?.name?.surname || ""}`.trim();

      const status = captureStatus === "COMPLETED" ? "completed" : "failed";

      await supabase
        .from("orders")
        .update({
          paypal_capture_id: captureId,
          status,
          payer_email: payerEmail,
          payer_name: payerName,
          updated_at: new Date().toISOString(),
          user_id: userId || null,
        })
        .eq("paypal_order_id", paypalOrderId);

      const { data: order } = await supabase
        .from("orders")
        .select("plan_id, plan_name, plan_type, amount")
        .eq("paypal_order_id", paypalOrderId)
        .maybeSingle();

      return new Response(
        JSON.stringify({ success: status === "completed", status, order }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
