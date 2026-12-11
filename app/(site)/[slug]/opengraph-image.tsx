import { ogImage, OG_SIZE } from "@/lib/og";
import { getService } from "@/lib/data";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Wavelength Electrical service";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getService((await params).slug);
  return ogImage({ kicker: s?.name ?? "Wavelength Electrical", title: s?.hero_title ?? s?.name ?? "Renewables across Sussex" });
}
