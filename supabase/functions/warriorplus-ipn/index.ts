import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface WarriorPlusIPN {
  email: string;
  transaction_id: string;
  customer_name: string;
  product_id: string;
  product_title: string;
  amount: string;
  subscription_id?: string;
  is_subscription?: string;
  action?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const formData = await req.formData();
    const ipnData: WarriorPlusIPN = {
      email: formData.get("email") as string,
      transaction_id: formData.get("transaction_id") as string,
      customer_name: formData.get("customer_name") as string,
      product_id: formData.get("product_id") as string,
      product_title: formData.get("product_title") as string,
      amount: formData.get("amount") as string,
      subscription_id: formData.get("subscription_id") as string || undefined,
      is_subscription: formData.get("is_subscription") as string || undefined,
      action: formData.get("action") as string || undefined,
    };

    console.log("Received IPN:", ipnData);

    const planMapping: Record<string, { plan_name: string, is_sovereign: boolean }> = {
      'XXXXX': { plan_name: 'App Builder', is_sovereign: false },
      'YYYYY': { plan_name: 'Video Creator', is_sovereign: false },
      'ZZZZZ': { plan_name: 'Professional', is_sovereign: false },
      'WWWWW': { plan_name: 'Empire', is_sovereign: false },
      'VVVVV': { plan_name: 'Agency', is_sovereign: false },
      'AAAAA': { plan_name: 'Sovereign', is_sovereign: true },
      'BBBBB': { plan_name: 'Sovereign', is_sovereign: true },
      'CCCCC': { plan_name: 'Sovereign', is_sovereign: true },
    };

    const planInfo = planMapping[ipnData.product_id];

    if (!planInfo) {
      console.error("Unknown product ID:", ipnData.product_id);
      return new Response(
        JSON.stringify({ error: "Unknown product" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (ipnData.action === "CANCEL" || ipnData.action === "REFUND") {
      const { error } = await supabase
        .from("users")
        .update({
          subscription_status: "cancelled",
          updated_at: new Date().toISOString()
        })
        .eq("email", ipnData.email);

      if (error) {
        console.error("Error cancelling subscription:", error);
        throw error;
      }

      return new Response(
        JSON.stringify({ message: "Subscription cancelled" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { data: existingUser, error: fetchError } = await supabase
      .from("users")
      .select("id, email")
      .eq("email", ipnData.email)
      .maybeSingle();

    if (fetchError) {
      console.error("Error fetching user:", fetchError);
      throw fetchError;
    }

    if (existingUser) {
      const updateData: Record<string, any> = {
        plan_name: planInfo.plan_name,
        subscription_status: "active",
        transaction_id: ipnData.transaction_id,
        updated_at: new Date().toISOString(),
      };

      if (planInfo.is_sovereign) {
        updateData.is_sovereign = true;
      }

      const { error } = await supabase
        .from("users")
        .update(updateData)
        .eq("email", ipnData.email);

      if (error) {
        console.error("Error updating user:", error);
        throw error;
      }
    } else {
      const { error } = await supabase.from("users").insert({
        email: ipnData.email,
        plan_name: planInfo.plan_name,
        is_sovereign: planInfo.is_sovereign,
        subscription_status: "active",
        transaction_id: ipnData.transaction_id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      if (error) {
        console.error("Error creating user:", error);
        throw error;
      }
    }

    return new Response(
      JSON.stringify({
        message: "User provisioned successfully",
        email: ipnData.email,
        plan: planInfo.plan_name,
        sovereign: planInfo.is_sovereign
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error processing IPN:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
