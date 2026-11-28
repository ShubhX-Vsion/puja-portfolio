# Puja Rani Roy — Portfolio

A separate React + TypeScript + Vite portfolio customized from the supplied ShubhX portfolio source. The original project was not overwritten. The public-facing content and visual theme have been adapted for Puja Rani Roy.

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Lucide React
- Supabase JS v2 (optional until a new Supabase project is configured)

## Local setup

1. Install Node.js 20 LTS (or a compatible current LTS release).
2. Extract this project folder.
3. Copy `.env.example` to `.env`.
4. Fill in the URL and publishable/anon key from the **new Puja Supabase project**. Do not use the original ShubhX project's credentials.
5. Install dependencies and run the app:

   ```bash
   npm ci
   npm run dev
   ```

6. Create a production build:

   ```bash
   npm run build
   npm run preview
   ```

The site can render without Supabase credentials, but cloud persistence and owner authentication will not work until Supabase is configured.

## Supabase setup — separate project only

Create a brand-new Supabase project inside the existing Supabase account. Do not select or modify the original ShubhX project.

In the new project's SQL Editor, run `supabase/schema.sql`. This creates:
- `public.portfolio_state`, containing the portfolio's certificate and resume metadata;
- a public-read storage bucket named `puja-portfolio-files`;
- RLS policies allowing public reads and owner-only database/storage writes.

Then configure these environment variables in `.env` and later in the separate Vercel project:

```env
VITE_SUPABASE_URL=YOUR_NEW_PUJA_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_NEW_PUJA_SUPABASE_PUBLISHABLE_OR_ANON_KEY
VITE_OWNER_EMAIL=pujaroy56661@gmail.com
```

In Supabase Authentication, create an email/password user for `pujaroy56661@gmail.com` and verify the email as required by your Auth settings. Set a strong password privately in the Supabase dashboard; do not put it in source code or Git. The app's Owner Login uses Supabase `signInWithPassword`.

The storage bucket is public-read because the current app displays uploaded certificate/resume files using Supabase public URLs. Upload, update, and delete operations remain restricted by the SQL policies to the owner email above. If you later require private documents, the app must be changed to use signed URLs before making the bucket private.

## Existing app capabilities preserved

- Public Home, About, Skills, Projects, Experience, Achievements, Certificates, and Contact sections
- Responsive navigation and mobile menu
- Dark/light theme toggle
- 3D glass cards, mouse tilt, hover and floating animations
- Supabase email/password owner login
- Owner dashboard for certificate slots, certificate metadata, certificate file uploads/removal, and resume PDF upload
- Certificate preview and download
- Resume download
- Supabase portfolio-state persistence and storage integration

## Source limitations identified

These limitations are inherited from the supplied source and are stated rather than represented as complete functionality:

- The owner dashboard does not provide CRUD screens for profile, skills, projects, or education. The source app used static constants for those sections.
- The contact form currently stores messages only in React memory for the current browser session. It does not send email or write messages to Supabase; a refresh clears them.
- No actual certificate scans or resume PDF were included in the uploads. The certificate slots are created without fake document images; upload real documents after configuring the owner account.
- Experience details were not supplied for Puja, so the section is intentionally an empty-state prompt rather than carrying over Shubham's employment history.
- No Puja GitHub or LinkedIn profile URL was supplied, so those links are left blank.
- The original source imports `./lib/supabase`, while the uploaded Supabase module was supplied as a standalone file. This project places the module at `src/lib/supabase.ts` to match the import.

## GitHub — separate repository

Create a new empty repository named `puja-portfolio` under `ShubhX-Vsion`. From this folder:

```bash
git init
git add .
git commit -m "Initial Puja Rani Roy portfolio"
git branch -M main
git remote add origin https://github.com/ShubhX-Vsion/puja-portfolio.git
git push -u origin main
```

Do not push until you have reviewed the project and explicitly approved publishing it. `.env` is ignored by Git.

## Vercel — separate deployment

1. Import only the new `puja-portfolio` GitHub repository as a new Vercel project.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_OWNER_EMAIL` as environment variables.
6. Deploy only after reviewing and approving the separate project.

No GitHub repository was created and no deployment was performed as part of this preparation.
