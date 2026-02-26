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

async function verifyWebhook(
  webhookId: string,
  headers: Record<string, string>,
  body: string,
  accessToken: string
): Promise<boolean> {
  const res = await fetch(`${PAYPAL_BASE_URL}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      auth_algo: headers["paypal-auth-algo"],
      cert_url: headers["paypal-cert-url"],
      transmission_id: headers["paypal-transmission-id"],
      transmission_sig: headers["paypal-transmission-sig"],
      transmission_time: headers["paypal-transmission-time"],
      webhook_id: webhookId,
      webhook_event: JSON.parse(body),
    }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  return data.verification_status === "SUCCESS";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const ok = () => new Response(JSON.stringify({ received: true }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const body = await req.text();
    let event: any;
    try {
      event = JSON.parse(body);
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers: corsHeaders });
    }

    const webhookId = Deno.env.get("PAYPAL_WEBHOOK_ID");
    if (webhookId) {
      const headerMap: Record<string, string> = {};
      req.headers.forEach((value, key) => { headerMap[key.toLowerCase()] = value; });
      const accessToken = await getAccessToken();
      const valid = await verifyWebhook(webhookId, headerMap, body, accessToken);
      if (!valid) {
        return new Response(JSON.stringify({ error: "Webhook verification failed" }), { status: 401, headers: corsHeaders });
      }
    }

    const eventType: string = event.event_type || "";
    const resource = event.resource || {};

    switch (eventType) {
      case "BILLING.SUBSCRIPTION.ACTIVATED": {
        const subscriptionId = resource.id;
        const nextBillingTime = resource.billing_info?.next_billing_time || null;
        const startTime = resource.start_time || null;
        const payerEmail = resource.subscriber?.email_address || "";
        const payerName = `${resource.subscriber?.name?.given_name || ""} ${resource.subscriber?.name?.surname || ""}`.trim();

        await supabase
          .from("subscriptions")
          .update({
            status: "active",
            payer_email: payerEmail,
            payer_name: payerName,
            next_billing_time: nextBillingTime,
            started_at: startTime,
            updated_at: new Date().toISOString(),
          })
          .eq("paypal_subscription_id", subscriptionId);
        break;
      }

      case "BILLING.SUBSCRIPTION.CANCELLED":
      case "BILLING.SUBSCRIPTION.EXPIRED": {
        const subscriptionId = resource.id;
        const newStatus = eventType === "BILLING.SUBSCRIPTION.CANCELLED" ? "cancelled" : "expired";

        await supabase
          .from("subscriptions")
          .update({
            status: newStatus,
            cancelled_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("paypal_subscription_id", subscriptionId);
        break;
      }

      case "BILLING.SUBSCRIPTION.SUSPENDED": {
        const subscriptionId = resource.id;
        await supabase
          .from("subscriptions")
          .update({
            status: "suspended",
            updated_at: new Date().toISOString(),
          })
          .eq("paypal_subscription_id", subscriptionId);
        break;
      }

      case "BILLING.SUBSCRIPTION.RE-ACTIVATED": {
        const subscriptionId = resource.id;
        const nextBillingTime = resource.billing_info?.next_billing_time || null;
        await supabase
          .from("subscriptions")
          .update({
            status: "active",
            cancelled_at: null,
            next_billing_time: nextBillingTime,
            updated_at: new Date().toISOString(),
          })
          .eq("paypal_subscription_id", subscriptionId);
        break;
      }

      case "PAYMENT.SALE.COMPLETED": {
        const billingAgreementId = resource.billing_agreement_id;
        if (billingAgreementId) {
          const nextBillingTime = resource.billing_info?.next_billing_time || null;
          await supabase
            .from("subscriptions")
            .update({
              status: "active",
              next_billing_time: nextBillingTime,
              updated_at: new Date().toISOString(),
            })
            .eq("paypal_subscription_id", billingAgreementId);
        }
        break;
      }

      default:
        break;
    }

    return ok();
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
