"use client";
import { SettingsEditor, type Section } from "@/components/hub/SettingsEditor";

const SECTIONS: Section[] = [
  { key: "company", title: "Company details", help: "Shown in the header, footer, quotes and invoices.", long: ["address", "areas"] },
  { key: "home", title: "Homepage hero", help: "The highlight is the word or phrase from the title drawn in yellow with a swoosh. Hero video plays silently behind the homepage hero (MP4, landscape, 10 to 20 seconds, ideally under 8 MB); the hero image is shown while it loads and on phones set to save data.", long: ["subtitle", "title"], labels: { hero_image: "Hero image (poster)", hero_video: "Hero background video" }, defaults: { hero_image: "/photos/van.jpg", hero_video: "" } },
  { key: "price_guide", title: "Price guides", help: "Shown on the homepage and on each service page. For each service: from (e.g. £5,500), range (e.g. £5,500 to £8,000) and typical (what the price is for). Clear 'from' to hide a service's price.", long: ["note"] },
  { key: "about", title: "About page", help: "The story supports ## headings and **bold**. Video can be a YouTube or Instagram link.", long: ["title", "lead", "story", "values", "video_url"] },
  { key: "trust", title: "Trust tiles (homepage)", help: "Icon names: shield, star, team, pin, solar, battery, ev." },
  { key: "accreditations", title: "Accreditations", help: "One per line." },
  { key: "google_rating", title: "Google rating", help: "Keep this matching your Google Business Profile.", labels: { label: "Rating word", count: "Number of reviews" } },
  { key: "private_payments", title: "Payment details on invoices", help: "Bank details and an optional card payment link (e.g. from Stripe or SumUp)." },
  { key: "brand", title: "Brand colours", help: "Change these and the whole website follows.", colors: true },
];

export default function Settings() {
  return <SettingsEditor title="Site settings & branding" sections={SECTIONS} />;
}
