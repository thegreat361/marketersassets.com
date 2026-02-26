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

interface Plan {
  name: string;
  amount: string;
  type: "subscription" | "one_time";
  paypalPlanId?: string;
}

const PLANS: Record<string, Plan> = {
  starter: { name: "Starter Plan", amount: "120.00", type: "subscription" },
  pro: { name: "Pro Plan", amount: "179.00", type: "subscription" },
  elite: { name: "Elite Plan", amount: "220.00", type: "subscription" },
  agency: { name: "Agency Plan", amount: "500.00", type: "subscription" },
  source_code: { name: "Source Code Package", amount: "499.00", type: "one_time" },
  hosted_ownership: { name: "Hosted + Ownership", amount: "999.00", type: "one_time" },
  lifetime_enterprise: { name: "Lifetime Enterprise", amount: "1999.00", type: "one_time" },
};

async function getAccessToken(): Promise<string> {
  const credentials = btoa(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`);
  const res = await fetch(`${PAYPAL_BASE_URL}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) throw new Error(`PayPal token error: ${await res.text()}`);
  const data = await res.json();
  return data.access_token;
}

async function getOrCreateBillingPlan(planId: string, accessToken: string): Promise<string> {
  const plan = PLANS[planId];

  const productRes = await fetch(`${PAYPAL_BASE_URL}/v1/catalogs/products`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: plan.name,
      description: `${plan.name} - Monthly Subscription`,
      type: "SERVICE",
      category: "SOFTWARE",
    }),
  });
  if (!productRes.ok) throw new Error(`PayPal product error: ${await productRes.text()}`);
  const product = await productRes.json();

  const billingPlanRes = await fetch(`${PAYPAL_BASE_URL}/v1/billing/plans`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: product.id,
      name: plan.name,
      description: `${plan.name} - Monthly Subscription`,
      status: "ACTIVE",
      billing_cycles: [
        {
          frequency: { interval_unit: "MONTH", interval_count: 1 },
          tenure_type: "REGULAR",
          sequence: 1,
          total_cycles: 0,
          pricing_scheme: {
            fixed_price: { value: plan.amount, currency_code: "USD" },
          },
        },
      ],
      payment_preferences: {
        auto_bill_outstanding: true,
        setup_fee_failure_action: "CONTINUE",
        payment_failure_threshold: 3,
      },
    }),
  });
  if (!billingPlanRes.ok) throw new Error(`PayPal billing plan error: ${await billingPlanRes.text()}`);
  const billingPlan = await billingPlanRes.json();
  return billingPlan.id;
}

async function createSubscription(paypalPlanId: string, planId: string, accessToken: string): Promise<any> {
  const plan = PLANS[planId];
  const res = await fetch(`${PAYPAL_BASE_URL}/v1/billing/subscriptions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      plan_id: paypalPlanId,
      application_context: {
        brand_name: "MarketersAssets",
        locale: "en-US",
        shipping_preference: "NO_SHIPPING",
        user_action: "SUBSCRIBE_NOW",
        return_url: "https://marketersassets.com/success",
        cancel_url: "https://marketersassets.com/",
      },
    }),
  });
  if (!res.ok) throw new Error(`PayPal create subscription error: ${await res.text()}`);
  return res.json();
}

async function createOneTimeOrder(planId: string, accessToken: string): Promise<any> {
  const plan = PLANS[planId];
  const res = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: { currency_code: "USD", value: plan.amount },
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
  if (!res.ok) throw new Error(`PayPal create order error: ${await res.text()}`);
  return res.json();
}

async function captureOneTimeOrder(paypalOrderId: string, accessToken: string): Promise<any> {
  const res = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders/${paypalOrderId}/capture`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error(`PayPal capture error: ${await res.text()}`);
  return res.json();
}

async function getSubscriptionDetails(subscriptionId: string, accessToken: string): Promise<any> {
  const res = await fetch(`${PAYPAL_BASE_URL}/v1/billing/subscriptions/${subscriptionId}`, {
    headers: { "Authorization": `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`PayPal get subscription error: ${await res.text()}`);
  return res.json();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const json = (data: any, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const url = new URL(req.url);
    const path = url.pathname.replace(/^\/paypal-checkout/, "");

    // ── Create order or subscription ──────────────────────────────────────
    if (req.method === "POST" && path === "/create-order") {
      const { planId, userId } = await req.json();

      if (!planId || !PLANS[planId]) return json({ error: "Invalid plan" }, 400);

      const plan = PLANS[planId];
      const accessToken = await getAccessToken();

      if (plan.type === "subscription") {
        const paypalPlanId = await getOrCreateBillingPlan(planId, accessToken);
        const subscription = await createSubscription(paypalPlanId, planId, accessToken);

        const approveLink = subscription.links?.find((l: any) => l.rel === "approve")?.href;

        await supabase.from("subscriptions").insert({
          user_id: userId || null,
          paypal_subscription_id: subscription.id,
          paypal_plan_id: paypalPlanId,
          plan_id: planId,
          plan_name: plan.name,
          amount: parseFloat(plan.amount),
          currency: "USD",
          status: "pending",
        });

        return json({ subscriptionId: subscription.id, approveUrl: approveLink, type: "subscription" });
      } else {
        const order = await createOneTimeOrder(planId, accessToken);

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

        const approveUrl = order.links?.find((l: any) => l.rel === "approve")?.href || "";

        return json({ orderId: order.id, approveUrl, type: "one_time" });
      }
    }

    // ── Capture one-time order ────────────────────────────────────────────
    if (req.method === "POST" && path === "/capture-order") {
      const { paypalOrderId, userId } = await req.json();
      if (!paypalOrderId) return json({ error: "Missing paypalOrderId" }, 400);

      const accessToken = await getAccessToken();
      const capture = await captureOneTimeOrder(paypalOrderId, accessToken);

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

      return json({ success: status === "completed", status, order });
    }

    // ── Activate subscription after user approves ─────────────────────────
    if (req.method === "POST" && path === "/activate-subscription") {
      const { subscriptionId, userId } = await req.json();
      if (!subscriptionId) return json({ error: "Missing subscriptionId" }, 400);

      const accessToken = await getAccessToken();
      const details = await getSubscriptionDetails(subscriptionId, accessToken);

      const payerEmail = details.subscriber?.email_address || "";
      const payerName = `${details.subscriber?.name?.given_name || ""} ${details.subscriber?.name?.surname || ""}`.trim();
      const status = details.status === "ACTIVE" ? "active" : "pending";
      const nextBillingTime = details.billing_info?.next_billing_time || null;
      const startTime = details.start_time || null;

      await supabase
        .from("subscriptions")
        .update({
          status,
          payer_email: payerEmail,
          payer_name: payerName,
          next_billing_time: nextBillingTime,
          started_at: startTime,
          updated_at: new Date().toISOString(),
          user_id: userId || null,
        })
        .eq("paypal_subscription_id", subscriptionId);

      const { data: sub } = await supabase
        .from("subscriptions")
        .select("plan_id, plan_name, amount")
        .eq("paypal_subscription_id", subscriptionId)
        .maybeSingle();

      return json({ success: status === "active", status, subscription: sub });
    }

    return json({ error: "Not found" }, 404);
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
