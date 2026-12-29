# AI correction of writing tasks (Supabase Edge Function)

Only Plus accounts, 20 corrections a month each (`MONTHLY_LIMIT` in `index.ts`). Until the key below is set, the site shows nothing.

1. SQL Editor: run `supabase/migrations/20261229100000_writing_corrections.sql`.
2. Edge Functions > Secrets: add `ANTHROPIC_API_KEY` with a key from platform.claude.com. Never put the key in this repository.
3. Edge Functions > Deploy a new function > Via Editor: name it `correct-writing`, paste `index.ts` and deploy.
4. In the settings of the function, turn off "Verify JWT": the function checks the account itself.

Set a monthly spend limit in the Claude Console as well.
