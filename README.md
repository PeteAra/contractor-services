# Turnkey — contractor platform MVP

A **product catalog + sales/CRM + validation framework** for a turnkey contractor business platform.

This is not a field-service operating system. Product modules and managed services are defined, sold, trialed, and measured here. Operational engines (voice AI, Stripe, calendars, SEO automation, and so on) stay placeholders until demand justifies them.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, Prisma, SQLite.

## Setup

```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

- Public catalog: [http://localhost:3000](http://localhost:3000)
- Staff desk: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- Default admin: `admin@turnkey.local` / `turnkey-admin` (see `.env.example`)

Reset demo data:

```bash
npm run db:reset
```

## What is in the catalog

**Product modules:** Website, AI Receptionist, Quotes & Sales, Scheduling & Jobs, Customer Management, Get Paid, Compliance & Documentation, Business Intelligence.

**Managed services:** Website Management, Local SEO, Google Business Profile Management, Lead Generation, Lead Qualification, Sales Follow-Up, Customer Reactivation, Review Generation, Compliance Administration, Network Opportunities.

Every offering can be shown publicly, attached to a prospect, trialed, subscribed (placeholder MRR), and scored for demand. Nothing in the catalog is a live product engine.

## Investment rule

Customer demand and economics decide engineering investment. The validation dashboard ranks offerings from interest, trials, conversion, paying customers, strategic importance, and technical complexity. Thresholds are not hardcoded.

Third party first: AI Receptionist → existing phone AI provider. Get Paid → track conceptually, Stripe later. Managed services → existing tools and human labor.
