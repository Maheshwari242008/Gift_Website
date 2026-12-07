# Digital Gift Website
React + Vite + Supabase + Cloudinary.
## Setup
1. `npm install`
2. Create a Supabase project → SQL editor → run `supabase/schema.sql`.
3. Cloudinary → Settings → Upload → add an **unsigned** upload preset.
4. `cp .env.example .env` and fill the 4 variables (anon key only; never the service-role key).
5. `npm run dev` / `npm run build`.
6. Deploy to Vercel, add the same env vars (`vercel.json` handles SPA routing).
## Security model
Table `gifts` has RLS on with no policies, so nobody can list it. Public access is through `get_gift(id)` (single gift). Creating returns an `edit_token` kept in the creator's browser (localStorage).
## Not yet implemented
Edit/draft UI (SQL `update_gift` exists), delete, rate limiting (add in Supabase Edge Function), image compression, upload progress bar, expiration UI, per-theme unique layouts (themes currently differ by palette, font, effects, heading).
