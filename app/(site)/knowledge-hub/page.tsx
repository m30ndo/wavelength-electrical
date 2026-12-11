import { permanentRedirect } from "next/navigation";

// The Knowledge Hub is now called Insights.
export default function OldHub() {
  permanentRedirect("/insights");
}
