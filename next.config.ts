import type { NextConfig } from "next";

// Old WordPress addresses, sent permanently to their new homes so search rankings carry over.
const OLD: [string, string][] = [
  ["/ev-charger-installation", "/ev-charging"],
  ["/solar-panel-installation", "/solar-panels"],
  ["/home-battery-systems", "/battery-storage"],
  ["/services", "/"],
  ["/blog", "/insights"],
  ["/knowledge-hub", "/insights"],
  ["/power-up-your-home-with-seamless-home-battery-systems-installation", "/insights/do-i-need-a-battery-with-solar"],
  ["/ev-charger-installation-in-sussex", "/insights/ev-charging-at-home"],
  ["/shine-bright-with-solar-the-essential-guide-to-successful-solar-panel-installation", "/insights/is-solar-worth-it"],
  ["/heat-pump-installation", "/heat-pumps"],
  ["/electrician", "/electrical"],
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }],
  },
  async redirects() {
    return [
      ...OLD.flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `${from}/`, destination: to, permanent: true },
      ]),
      { source: "/knowledge-hub/:slug", destination: "/insights/:slug", permanent: true },
      { source: "/category/:path*", destination: "/insights", permanent: true },
      { source: "/feed", destination: "/insights", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] }];
  },
};

export default nextConfig;
