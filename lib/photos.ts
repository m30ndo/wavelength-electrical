/** Default photos per service. A service's own image_url (set in the Hub) wins. */
export const SERVICE_PHOTO: Record<string, string> = {
  "solar-panels": "/photos/drone.jpg",
  "battery-storage": "/photos/battery.jpg",
  "ev-charging": "/photos/garage.jpg",
  "heat-pumps": "/photos/heatpump.jpg",
  electrical: "/photos/talk.jpg",
};
export const SERVICE_GALLERY: Record<string, string[]> = {
  "solar-panels": ["/photos/drone.jpg", "/photos/panels.jpg", "/photos/drone6.jpg", "/photos/dmegc.jpg"],
  "battery-storage": ["/photos/battery.jpg", "/photos/cabinet.jpg", "/photos/powercut.jpg", "/photos/talk.jpg"],
  "ev-charging": ["/photos/garage.jpg", "/photos/van.jpg", "/photos/van-side.jpg", "/photos/talk.jpg"],
  "heat-pumps": ["/photos/heatpump.jpg", "/photos/roof.jpg", "/photos/van.jpg", "/photos/talk.jpg"],
  electrical: ["/photos/talk.jpg", "/photos/cabinet.jpg", "/photos/van-side.jpg", "/photos/garage.jpg"],
};
export const photoFor = (slug: string, own?: string | null) => own || SERVICE_PHOTO[slug] || "/photos/van.jpg";

export type PriceRow = { from: string; range?: string; typical?: string };
export type PriceGuide = { note?: string } & Record<string, PriceRow | string | undefined>;
export const priceFor = (g: unknown, slug: string): PriceRow | null => {
  const row = (g as Record<string, unknown> | undefined)?.[slug];
  return row && typeof row === "object" && (row as PriceRow).from ? (row as PriceRow) : null;
};

/** Options for the "What do you need?" dropdown on the quote form. */
export const NEEDS = [
  "Solar panels",
  "Solar panels + battery",
  "Home battery",
  "EV charger",
  "Heat pump",
  "Electrical work (fuse board, rewire, lighting)",
  "Something else",
];
