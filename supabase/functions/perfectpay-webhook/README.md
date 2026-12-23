# PerfectPay webhook (Supabase Edge Function)

## Deploy (once)
1. Install the Supabase CLI and log in (`supabase login`).
2. From the repo folder: `supabase link --project-ref ceinkfqqbxtwbisrrjds`
3. Set the token (paste it in your terminal, not in the chat):
   `supabase secrets set PERFECTPAY_TOKEN=<token from PerfectPay>`
4. Deploy without JWT check (PerfectPay does not send a Supabase token):
   `supabase functions deploy perfectpay-webhook --no-verify-jwt`

The function URL will be:
`https://ceinkfqqbxtwbisrrjds.supabase.co/functions/v1/perfectpay-webhook`

## PerfectPay
Tools > Webhooks (PostBack) > add, paste the URL above, pick the sale and subscription events, and save.
Use the test tab to send a test event and check the event names. Update `PLUS_EVENTS` and `STANDARD_EVENTS` in `index.ts` if they differ.

## Check
After a test purchase with the e-mail of an account, the `profiles` row for that account should change `plan`.
