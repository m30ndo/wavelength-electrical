import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Wavelength Electrical: solar panels, batteries and EV chargers in Sussex";

export default function Image() {
  return ogImage({ kicker: "MCS certified · our own engineers", title: "Solar panels, batteries and EV chargers across Sussex" });
}
