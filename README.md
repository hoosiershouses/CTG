# Student Housing OS

The modern way to find and lease student housing. Stage 1 MVP delivery, integrating Next.js App Router with Supabase Auth + Postgres + Row Level Security.

## Features
- **Discovery (Public)**: Students can search for properties by lease year, see amenities, view photos, and send inquiries. Implemented with premium glassmorphism styling and dark mode.
- **Leasing Portal (Management)**: Property management dashboard for tracking active listings, managing new leads (inquiries), and moderating reviews.
- **Tenant Isolation**: Supabase Row Level Security (RLS) ensures that companies can only see and edit their own properties, units, listings, and leads.

## Local Setup

### 1. Prerequisites
- Node.js (v18+)
- A Supabase project (hosted at supabase.com)

### 2. Next.js Frontend
```bash
npm install
npm run dev
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Database Setup (Supabase)
To set up the initial schema, RLS policies, and triggers:
1. Go to your Supabase project dashboard -> SQL Editor
2. Copy and paste the contents of `supabase/migrations/0000_schema.sql` and run it.
3. Next, copy and paste the contents of `supabase/migrations/0001_rls.sql` to apply the Row Level Security constraints.

*(Note: Data seeding for UI testing is currently mocked via `src/lib/mockData.ts` allowing you to view the frontend without inserting data manually.)*

## Architecture Overview

**Tech Stack**: Next.js App Router, Tailwind CSS (v4), shadcn/ui, Supabase (GoTrue Auth, SSR Client).

The database uses robust Enum types and Row Level Security. Company members are joined via the `company_members` table, granting them access only to their specific properties, units, and leads. Global Admins can bypass isolation for oversight.

### Expanding to Stage 2-3
The schema already contains placeholder tables for `applications`, `documents`, `leases`, and `payments`. When Stage 2 begins, these tables simply need their respective Next.js views built—no destructive database migrations are required.
