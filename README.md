# SeniorCare Scheduler: Coordination for Aging-in-Place Services

## The Opportunity

US population is aging fast. Share of 65+ will hit ~23% by 2050. Senior housing occupancy is high (89%+) with lowest construction pipeline since 2006.

Demand for in-home care, caregiver scheduling, and family coordination far exceeds supply of simple, affordable tools. Families and small agencies still use text chains and paper calendars.

**This solves it:** clean scheduler for caregivers, family visibility, and basic billing. Target small home-care agencies and independent caregivers in suburban and mid-size markets.

Price: $39-99/mo per agency or $9/mo per family.

## Action Plan to Start & Profit

1. **Talk to users (Week 1):** Interview 5 families with elderly parents and 5 small home-care agencies. Ask about scheduling pain points.
2. **Deploy today:** Clone, `npm install`, `npm run dev`. Vercel deploy is one click.
3. **Get first customers:** Local senior centers, Facebook groups for caregivers, partnerships with existing agencies. Offer free setup.
4. **Revenue path:** 30 agencies at $79/mo = $2.4k MRR. Expand with family premium features.
5. **Next features:** SMS reminders, medication logs, care notes, Stripe billing.

Realistic, practical, solves a real daily problem for millions of American families.

## Tech Stack

- Next.js 15 + TypeScript + Tailwind
- Client-side demo with local state (production: Prisma + Postgres)
- Clean, reusable components
- Enterprise-grade structure without the complexity

## Run

```bash
npm install
npm run dev
```

## Architecture Notes

Keep it simple. Data layer isolated. Server/client boundary clear. Easy to extend with auth (Clerk/NextAuth) and payments later.
