import type { Metadata } from "next";

// The Hub is staff-only: keep it out of search results entirely.
export const metadata: Metadata = { title: "Hub", robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } } };

export default function HubRoot({ children }: { children: React.ReactNode }) {
  return children;
}
