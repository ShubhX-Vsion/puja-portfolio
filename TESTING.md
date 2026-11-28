# Testing and readiness notes

## Static checks completed

- Confirmed the project entry point and Vite source path are aligned (`index.html` → `src/main.tsx`).
- Confirmed `src/App.tsx` imports the Supabase module at `src/lib/supabase.ts`.
- Confirmed the app's database row ID and storage bucket match `supabase/schema.sql`.
- Confirmed `.env` is excluded by `.gitignore`, while `.env.example` is included.
- Confirmed the original ShubhX Supabase URL/key were not copied into this project.
- Confirmed no certificate images or resume file were fabricated.

## Build status

A production build could not be verified in this environment. `npm ci` did not complete before the execution timeout; an offline retry then reported a missing npm cache package (`yallist`). The partial `node_modules` directory was removed from the deliverable. Run `npm ci` and `npm run build` locally with registry access before deploying.

## Manual tests still required

After dependencies are installed and the new Supabase project is configured, test:
- Desktop/tablet/mobile layouts
- Navigation and theme toggle
- Project live demo link
- Supabase owner login
- Certificate slot add/edit/delete
- Certificate file upload, preview, and download
- Resume PDF upload and download
- Cloud portfolio-state read/write
- Storage RLS behavior using both owner and anonymous sessions

No Supabase project was created, no credentials were configured, no GitHub repository was created, and no Vercel deployment was performed.
