// Receives PerfectPay postbacks (webhooks) and sets the account class in public.profiles.
// Secrets (set in Supabase, never in the repo):
//   PERFECTPAY_TOKEN  -> the token PerfectPay sends with each postback (Tools > Webhooks / PostBack)
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
//
// The event names below are assumptions: confirm them in the PerfectPay test tab and adjust.
import { createClient } from "npm:@supabase/supabase-js@2";

// PerfectPay labels (Portuguese, as shown in the webhook event list), normalised to lowercase with underscores
const PLUS_EVENTS = ["aprovado", "assinatura_renovada", "assinatura_iniciada", "approved", "subscription_renewed", "completed"];
const STANDARD_EVENTS = ["assinatura_cancelada", "assinatura_expirada", "assinatura_pendente", "cancelado_rejeitado", "devolvido", "charge_back", "canceled", "subscription_canceled", "refunded", "chargeback", "expired", "past_due"];
const normalise = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/[\s/]+/g, "_");

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("ok");

  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch {
    const form = await req.formData();
    body = Object.fromEntries(form.entries());
  }

  // 1) The postback must carry our token
  if (!body.token || body.token !== Deno.env.get("PERFECTPAY_TOKEN")) {
    return new Response("forbidden", { status: 403 });
  }

  const event = normalise(String(body.sale_status_enum_key ?? body.status ?? body.event ?? ""));
  const email = String(body.customer?.email ?? body.email ?? "").trim().toLowerCase();
  if (!email) return new Response("no email", { status: 400 });

  let plan: "plus" | "standard" | null = null;
  if (PLUS_EVENTS.includes(event)) plan = "plus";
  if (STANDARD_EVENTS.includes(event)) plan = "standard";
  // Temporary diagnostic: shows the event name and field names in Supabase > Logs (no token or e-mail is logged)
  console.log("perfectpay event:", event, "| fields:", Object.keys(body).join(","));
  if (!plan) return new Response("event ignored", { status: 200 });

  // 2) Find the account by e-mail and update its class
  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  let userId: string | null = null;
  for (let page = 1; page < 50 && !userId; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return new Response("lookup failed", { status: 500 });
    const found = data.users.find((u) => (u.email ?? "").toLowerCase() === email);
    if (found) userId = found.id;
    if (data.users.length < 200) break;
  }
  if (!userId) return new Response("no account with this e-mail", { status: 404 });

  const { error } = await admin.from("profiles").update({ plan }).eq("id", userId);
  if (error) return new Response("update failed", { status: 500 });

  return new Response(JSON.stringify({ ok: true, plan }), { headers: { "content-type": "application/json" } });
});
