export type FieldType =
  | "text" | "textarea" | "markdown" | "number" | "boolean" | "select" | "date"
  | "image" | "video" | "photos" | "lines" | "faqs" | "slug";

export type Field = { name: string; label: string; type: FieldType; options?: { value: string; label: string }[]; help?: string; required?: boolean; wide?: boolean };

export type Resource = {
  key: string;
  table: string;
  label: string;
  singular: string;
  icon: string;
  group: "Website" | "CRM";
  order: { column: string; ascending: boolean };
  list: string[];
  title: string;
  fields: Field[];
  defaults?: Record<string, unknown>;
  pk?: string;
};

const SERIES = [
  { value: "explains", label: "Wavelength Explains" },
  { value: "install", label: "Install Day" },
  { value: "air", label: "From the Air" },
  { value: "team", label: "Behind the Scenes" },
];
const SERVICE_SLUGS = [
  { value: "", label: "None" },
  { value: "solar-panels", label: "Solar panels" },
  { value: "battery-storage", label: "Home batteries" },
  { value: "ev-charging", label: "EV chargers" },
  { value: "heat-pumps", label: "Heat pumps" },
  { value: "electrical", label: "Electrical work" },
];
const ICONS = ["solar", "battery", "ev", "bulb", "heatpump", "thermostat", "home", "shield", "star", "wave"].map((v) => ({ value: v, label: v }));

export const RESOURCES: Resource[] = [
  {
    key: "services", table: "services", label: "Services", singular: "service", icon: "solar", group: "Website",
    order: { column: "sort", ascending: true }, list: ["name", "tagline", "featured", "published"], title: "name",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", required: true, help: "e.g. solar-panels → /solar-panels" },
      { name: "icon", label: "Icon", type: "select", options: ICONS },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "hero_title", label: "Page headline", type: "text", wide: true },
      { name: "summary", label: "Summary", type: "textarea", wide: true },
      { name: "body", label: "Main text", type: "markdown", wide: true, help: "Use ## for headings, **bold**, and - for bullet lists." },
      { name: "benefits", label: "Benefits (one per line)", type: "lines", wide: true },
      { name: "faqs", label: "FAQs", type: "faqs", wide: true },
      { name: "image_url", label: "Image", type: "image" },
      { name: "video_url", label: "Video", type: "video" },
      { name: "featured", label: "Featured (our speciality)", type: "boolean" },
      { name: "sort", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
      { name: "seo_title", label: "SEO title", type: "text", wide: true },
      { name: "seo_description", label: "SEO description", type: "textarea", wide: true },
    ],
    defaults: { icon: "solar", benefits: [], faqs: [], published: true, sort: 10 },
  },
  {
    key: "products", table: "products", label: "Our systems", singular: "product", icon: "battery", group: "Website",
    order: { column: "sort", ascending: true }, list: ["brand", "model", "category", "published"], title: "brand",
    fields: [
      { name: "category", label: "Category", type: "select", options: [
        { value: "solar_panel", label: "Solar panels" }, { value: "mounting", label: "Mounting" }, { value: "inverter", label: "Inverters" },
        { value: "battery", label: "Batteries" }, { value: "ev_charger", label: "EV chargers" }, { value: "heat_pump", label: "Heat pumps" }] },
      { name: "brand", label: "Brand", type: "text", required: true },
      { name: "model", label: "Model", type: "text" },
      { name: "for_you", label: "For you (customer benefit)", type: "textarea", wide: true },
      { name: "why_we_fit", label: "Why we fit it", type: "textarea", wide: true },
      { name: "warranty", label: "Warranty", type: "text", wide: true },
      { name: "logo_url", label: "Brand logo (SVG or transparent PNG)", type: "image" },
      { name: "image_url", label: "Product photo", type: "image" },
      { name: "preferred", label: "Preferred", type: "boolean" },
      { name: "sort", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { category: "solar_panel", preferred: true, published: true, sort: 10 },
  },
  {
    key: "team", table: "team_members", label: "Team", singular: "team member", icon: "team", group: "Website",
    order: { column: "sort", ascending: true }, list: ["name", "role", "published"], title: "name",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role", type: "text" },
      { name: "bio", label: "One or two lines", type: "textarea", wide: true },
      { name: "qualifications", label: "Qualifications", type: "text" },
      { name: "photo_url", label: "Headshot", type: "image" },
      { name: "sort", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { published: true, sort: 10 },
  },
  {
    key: "projects", table: "projects", label: "Recent work", singular: "project", icon: "pin", group: "Website",
    order: { column: "created_at", ascending: false }, list: ["title", "town", "system", "published"], title: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "town", label: "Town", type: "text" },
      { name: "system", label: "System", type: "text", help: "e.g. 4.4 kWp solar + 10 kWh battery" },
      { name: "service_slug", label: "Show on service page", type: "select", options: SERVICE_SLUGS },
      { name: "summary", label: "One line about the job", type: "textarea", wide: true },
      { name: "photos", label: "Photos", type: "photos", wide: true },
      { name: "video_url", label: "Video", type: "video" },
      { name: "completed_on", label: "Completed", type: "date" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { photos: [], published: true },
  },
  {
    key: "videos", table: "videos", label: "Videos", singular: "video", icon: "video", group: "Website",
    order: { column: "sort", ascending: true }, list: ["title", "series", "service_slug", "published"], title: "title",
    fields: [
      { name: "title", label: "Title on cover", type: "text", required: true },
      { name: "series", label: "Series", type: "select", options: SERIES },
      { name: "url", label: "Video (upload, or paste a YouTube or Instagram link)", type: "video", wide: true },
      { name: "cover_url", label: "Cover image", type: "image" },
      { name: "service_slug", label: "Show on service page", type: "select", options: SERVICE_SLUGS },
      { name: "featured", label: "Show on homepage", type: "boolean" },
      { name: "sort", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { series: "explains", featured: true, published: true, sort: 10 },
  },
  {
    key: "posts", table: "posts", label: "Insights", singular: "article", icon: "blog", group: "Website",
    order: { column: "updated_at", ascending: false }, list: ["title", "category", "status"], title: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, wide: true },
      { name: "slug", label: "Web address", type: "slug", required: true },
      { name: "category", label: "Category", type: "select", options: ["Solar", "Batteries", "EV charging", "Electrical", "Grants & tariffs"].map((v) => ({ value: v, label: v })) },
      { name: "excerpt", label: "Short answer / summary", type: "textarea", wide: true },
      { name: "body", label: "Article", type: "markdown", wide: true, help: "Start with **The short answer:** then the detail. ## for headings." },
      { name: "cover_url", label: "Cover image", type: "image" },
      { name: "video_url", label: "Video answer", type: "video" },
      { name: "author", label: "Author", type: "text" },
      { name: "status", label: "Status", type: "select", options: [{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }] },
      { name: "seo_description", label: "SEO description", type: "textarea", wide: true },
    ],
    defaults: { category: "Solar", status: "draft", author: "Wavelength team" },
  },
  {
    key: "reviews", table: "reviews", label: "Reviews", singular: "review", icon: "star", group: "Website",
    order: { column: "reviewed_on", ascending: false }, list: ["author", "town", "rating", "published"], title: "author",
    fields: [
      { name: "author", label: "Customer first name", type: "text", required: true },
      { name: "town", label: "Town", type: "text" },
      { name: "rating", label: "Stars", type: "number" },
      { name: "body", label: "Review (copy from Google)", type: "textarea", wide: true, required: true },
      { name: "source", label: "Source", type: "text" },
      { name: "reviewed_on", label: "Date", type: "date" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { rating: 5, source: "Google", published: true, featured: true },
  },
  {
    key: "towns", table: "towns", label: "Town pages", singular: "town", icon: "pin", group: "Website", pk: "slug",
    order: { column: "sort", ascending: true }, list: ["name", "slug", "published"], title: "name",
    fields: [
      { name: "name", label: "Town", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", required: true },
      { name: "intro", label: "Intro", type: "textarea", wide: true },
      { name: "body", label: "Local page text", type: "markdown", wide: true },
      { name: "sort", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { published: true, sort: 10 },
  },
  {
    key: "faqs", table: "faqs", label: "FAQs", singular: "FAQ", icon: "ai", group: "Website",
    order: { column: "sort", ascending: true }, list: ["question", "topic", "published"], title: "question",
    fields: [
      { name: "question", label: "Question", type: "text", required: true, wide: true },
      { name: "answer", label: "Answer", type: "textarea", required: true, wide: true },
      { name: "topic", label: "Topic", type: "select", options: ["general", "solar", "battery", "ev", "electrical"].map((v) => ({ value: v, label: v })) },
      { name: "sort", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
    defaults: { topic: "general", published: true, sort: 10 },
  },
  {
    key: "customers", table: "customers", label: "Customers", singular: "customer", icon: "team", group: "CRM",
    order: { column: "created_at", ascending: false }, list: ["name", "postcode", "phone", "email"], title: "name",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "email", label: "Email", type: "text" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "postcode", label: "Postcode", type: "text" },
      { name: "address", label: "Address", type: "textarea", wide: true },
      { name: "notes", label: "Notes", type: "textarea", wide: true },
    ],
  },
  {
    key: "price-list", table: "price_items", label: "Price list", singular: "price item", icon: "pound", group: "CRM",
    order: { column: "sort", ascending: true }, list: ["name", "category", "unit_price", "vat_rate", "active"], title: "name",
    fields: [
      { name: "name", label: "Item", type: "text", required: true, wide: true },
      { name: "category", label: "Category", type: "text" },
      { name: "unit", label: "Unit", type: "text" },
      { name: "unit_price", label: "Price (£, before VAT)", type: "number" },
      { name: "vat_rate", label: "VAT %", type: "number", help: "Check the current VAT rate for solar and batteries." },
      { name: "sort", label: "Order", type: "number" },
      { name: "active", label: "Active", type: "boolean" },
    ],
    defaults: { unit: "each", unit_price: 0, vat_rate: 20, active: true, sort: 10 },
  },
];

export const resourceByKey = (k: string) => RESOURCES.find((r) => r.key === k);

export const STATUS_LABELS: Record<string, string> = {
  new: "New", contacted: "Contacted", survey_booked: "Survey booked", quoted: "Quoted", won: "Won", lost: "Lost",
};

export const money = (n: number | string | null | undefined) =>
  `£${Number(n ?? 0).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
