# AI/ML Engineer Roadmap

A learning roadmap with Google sign-in, topic progress tracking and a responsive interface. The current app includes Python fundamentals and Git, with additional learning categories planned.

## Stack

Next.js App Router, TypeScript, React, Tailwind CSS, Supabase Auth and PostgreSQL.

## Local setup

```sh
npm ci
npm run dev
```

Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`. Set up Google OAuth in the Supabase project and configure the appropriate redirect URL. The browser uses the public anonymous key; never put a service-role credential in client code.

The app stores per-user topic completion in `user_progress`. Before deploying, create the required schema and enforce Supabase row-level security so each signed-in user can only read or update their own records. A separate SQL migration is not included in this repository.

See `app/auth/callback/route.ts`, `lib/supabase.ts` and `app/page.tsx` for authentication and progress management. The prior README identifies the MIT license; confirm before redistribution.
