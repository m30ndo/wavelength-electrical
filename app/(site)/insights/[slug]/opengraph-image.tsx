import { ogImage, OG_SIZE } from "@/lib/og";
import { getPost } from "@/lib/data";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Wavelength Electrical insight";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  return ogImage({ kicker: `Insights · ${p?.category ?? "Going electric"}`, title: p?.title ?? "Going electric, honestly explained" });
}
