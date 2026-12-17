"use client";
import { SettingsEditor, type Section } from "@/components/hub/SettingsEditor";

const SECTIONS: Section[] = [
  { key: "company", title: "Company details", help: "Shown in the header, footer, quotes and invoices.", long: ["address", "areas"] },
  { key: "home", title: "Homepage hero", help: "The highlight is the part of the title shown in yellow. Extra headline lines rotate in after the title, one per line; wrap words in *asterisks* to show them in yellow. Hold time is how long each line stays on screen.", long: ["subtitle", "title", "lines"], labels: { lines: "Extra headline lines (one per line)", hold_seconds: "Hold time (seconds)" }, defaults: { lines: [], hold_seconds: 2 } },
  { key: "about", title: "About page", help: "The story supports ## headings and **bold**. Video can be a YouTube or Instagram link.", long: ["title", "lead", "story", "values", "video_url"] },
  { key: "trust", title: "Trust tiles (homepage)", help: "Icon names: shield, star, team, pin, solar, battery, ev." },
  { key: "accreditations", title: "Accreditations", help: "One per line." },
  { key: "google_rating", title: "Google rating", help: "Keep this matching your Google Business Profile.", labels: { label: "Rating word", count: "Number of reviews" } },
  { key: "finder", title: "Energy finder", help: "Suggested solar size (kWp) and battery size (kWh) by number of bedrooms. Prices stay hidden unless 'show prices' is ticked.", long: ["note"] },
  { key: "private_payments", title: "Payment details on invoices", help: "Bank details and an optional card payment link (e.g. from Stripe or SumUp)." },
  { key: "brand", title: "Brand colours", help: "Change these and the whole website follows.", colors: true },
];

export default function Settings() {
  return <SettingsEditor title="Site settings & branding" sections={SECTIONS} />;
}
