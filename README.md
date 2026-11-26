# Thulwane Organic Farming

A React and Vite farmer registration site. Supabase provides account sign-in, PostgreSQL data storage, and private photo storage. Farmer records are protected by database Row Level Security (RLS).

## What is included

- Email and password sign-up and sign-in using Supabase Auth.
- Email verification and password reset flows.
- Farmer profile and farm information saved in Supabase.
- Private photo uploads. Each farmer can access only files in their own folder.
- Database policies that let a signed-in farmer read and update only their own record.
- No public API that lists, edits, or deletes farmer records.

The website does not have a separate in-app administrator page. The project owner manages farmer information through the Supabase Dashboard, described below.

## Set up Supabase

1. Create a project at [supabase.com](https://supabase.com/).
2. In the Supabase Dashboard, open **SQL Editor**, create a query, and run the complete migration in [`supabase/migrations/20261126140000_initial_setup.sql`](./supabase/migrations/20261126140000_initial_setup.sql). It creates the farmer table, signup trigger, RLS policies, and private photo bucket.
3. Open **Project Settings → API** and copy the **Project URL** and **anon/public key**.
4. Copy `.env.example` to `.env.local` and fill in the values:

   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

   The anon/public key is expected in the browser; RLS protects the data. **Never put a `service_role` or secret key in this file, in front-end code, or in GitHub.**

5. In **Authentication → URL Configuration**, set the Site URL to your production website address. Add these allowed redirect URLs:
   - `http://localhost:3000/**` for local development.
   - `https://YOUR-SITE.pages.dev/**` for Cloudflare Pages, replacing `YOUR-SITE`.
6. Enable email confirmation in **Authentication → Providers → Email**. Before inviting the public, configure a reliable SMTP provider in Supabase so confirmation and password-reset emails can be delivered.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. If Supabase settings are missing, the app displays a setup message instead of silently using demo accounts or browser-only records.

Check the project before deployment:

```powershell
npm run lint
npm run build
```

## Deploy the website

Supabase stores accounts, records, and photos; it does not host this React website. A free static host such as [Cloudflare Pages](https://pages.cloudflare.com/) can host the built site:

1. Push the project to a GitHub repository. Do not commit `.env.local`.
2. Create a Cloudflare Pages project connected to that repository.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as the Pages project environment variables for both production and preview builds.
5. Deploy, then add the resulting `https://YOUR-SITE.pages.dev/**` URL to Supabase's allowed redirect URLs.

The free plans have usage limits and may pause inactive projects. Check the current Supabase and Cloudflare plan limits before using the site for real registrations.

## How to view and manage farmer information as the administrator

Sign in to the **Supabase Dashboard** using the account that owns the project. Open your project, then:

### View farmer records

1. Select **Table Editor**.
2. Open **public → farmer_records**.
3. Search or filter the rows. Each row represents one farmer account.
4. The table shows key details such as email, mobile number, name, province, municipality, farm name, registration status, progress, and readiness score.
5. Open the `profile` JSON value for personal and location details, including date of birth and any ID/passport number provided.
6. Open the `farm_info` JSON value for produce, farm operations, certifications, support, and DWS registration references.
7. `uploaded_files` contains photo metadata and private storage paths; it is not a public image URL.

### Manage accounts and photos

- **Authentication → Users:** find accounts, review confirmation status, and manage or remove accounts.
- **Storage → farmer-uploads:** review and remove uploaded photos. The bucket is private and files are stored under the farmer's Auth user ID.
- Use **Table Editor** to correct record details or export data when needed.

Deleting a row in `farmer_records` does **not** delete its Supabase Auth account. To remove an account and its farmer row, delete the account from **Authentication → Users**; the database row is set to cascade-delete. Remove that user's files from **Storage → farmer-uploads** as well, since storage objects are not automatically deleted with the row.

### Administrator and privacy safety

- Your Supabase project-owner account can access all records. Protect it with a strong unique password and multi-factor authentication; do not share the owner login with farmers.
- Farmers using the website can access only their own database row and files. Do not weaken or remove the RLS policies.
- Keep ID/passport numbers, contact details, addresses, and uploaded files confidential. Only collect information you need and follow the applicable privacy requirements.
- Supabase free projects can pause after inactivity and have limited storage/egress. Keep separate backups before making bulk changes; a free plan is not a substitute for a production backup and recovery plan.

## Existing demo data

The old demo login and the old Express/Huawei API have been removed. The browser's previous `localStorage` contents are not imported into Supabase. If that browser contains real records, export and review them securely before clearing browser data; do not upload demo records as real registrations.
