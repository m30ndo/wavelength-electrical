import { permanentRedirect } from "next/navigation";

// The Knowledge Hub is now called Insights.
export default async function OldArticle({ params }: { params: Promise<{ slug: string }> }) {
  permanentRedirect(`/insights/${(await params).slug}`);
}
