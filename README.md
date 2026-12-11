# Wavelength Electrical: website and Hub

A solar-led website for Wavelength Electrical with its own back office ("the Hub"), built with Next.js 15 and Supabase.

## What's in it

**Website**
- Homepage with postcode start, tech tiles (solar featured), trust tiles, solar spotlight, how it works, branded reels, reviews, recent work, Knowledge Hub, FAQs
- Energy finder at `/find`: postcode → interests → home (type, bedrooms, ownership) → roof and energy → contact → suggested plan. Every submission lands in the Hub as an enquiry.
- Service pages: `/solar-panels`, `/battery-storage`, `/ev-charging`, `/heat-pumps`, `/electrical`
- `/our-systems` (tabbed kit and "why we fit it"), `/team`, `/about`, `/recent-work`, `/knowledge-hub`, `/areas/[town]`, `/contact`
- SEO: per-page titles and descriptions, LocalBusiness / FAQ / Article structured data, `sitemap.xml`, `robots.txt`, `llms.txt` for AI assistants
- Brand colours, animated logo (bolt strikes, ring shakes) and the bespoke 28-icon set

**Hub** at `/hub` (staff only)
- Dashboard: enquiries this month, quotes awaiting reply, money owed, win rate, pipeline board, enquiry sources
- Enquiries with status, notes and one-click "Create quote"
- Quotes and invoices: line items from your price list, VAT, totals, deposit or full invoice from a quote, print or save as PDF
- Customers and price list
- Editors for every part of the website: services, our systems, team, recent work (photo uploads), videos (upload or YouTube / Instagram link), Knowledge Hub, reviews, town pages, FAQs
- Site settings & branding (company details, homepage hero, About page, trust tiles, finder sizing, brand colours, invoice payment details)
- Social channels (links used across the site, plus a caption helper for posting finished jobs)
- Users: approve team members and set roles (admin, office, engineer)

## Supabase

Project: **Wavelength Electrical** (`wbanltihvffoksrqkqhz`, London) in the Distinktive organisation. The schema, security rules and starter content are already applied. The SQL is in `supabase/migrations` and `supabase/seed.sql` if you ever need to rebuild it.

Security: Row Level Security is on for every table. The public can read published content and submit an enquiry, nothing else. Customers, quotes, invoices and bank details are staff only. The Supabase security advisor reports no issues.

## Run it

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/hub.

**First login:** go to `/hub/login`, choose "Create account". The first account becomes the admin. Everyone after that waits as "pending" until an admin approves them under Hub › Users. If email confirmation is on in Supabase (Authentication › Providers › Email), confirm the email first.

Without the Supabase keys the public site still runs in demo mode using `lib/seed.json`.

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Import it in Vercel and add the three variables from `.env.example`.
3. In Supabase › Authentication › URL configuration, set the Site URL to the live domain.
4. Point the domain at Vercel and submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

Never set `HUB_PREVIEW` in production: it only exists for local screenshots with mocked data.

## Before launch: content to add in the Hub

- Team names, roles and headshots (placeholders are in now)
- The owner's story on the About page (Site settings › About page)
- Real Google reviews (Reviews), and the business email (Site settings › Company)
- Your prices in the Price list (all set to £0 for now) and the VAT rate for each item
- The real reel videos and covers (Videos), and real install photos (Recent work)
- Optional: bank details or a card payment link for invoices
