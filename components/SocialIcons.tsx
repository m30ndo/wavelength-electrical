/** Simple outline icons for the social links set in the Hub (Site settings › Social). */
const PATHS: Record<string, { label: string; d: React.ReactNode }> = {
  instagram: { label: "Instagram", d: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" /></> },
  facebook: { label: "Facebook", d: <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8.9v3h2.6V21" /> },
  threads: { label: "Threads", d: <path d="M16.6 11.2c-.5-2.4-2.2-3.6-4.6-3.6-2.9 0-4.8 2.1-4.8 4.9 0 3 2 5.3 5.2 5.3 2.7 0 4.6-1.6 4.6-3.8 0-2-1.6-3.2-3.9-3.2-2 0-3.3 1-3.3 2.4 0 1.2 1 2 2.4 2 2.1 0 3.4-1.7 3.4-4.6V9.4M12 21c-5 0-8-3.5-8-9s3-9 8-9c3.7 0 6.3 1.9 7.4 5.3" /> },
  google: { label: "Google", d: <path d="M20.6 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.8c-.2 1.1-.8 2-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5ZM12 21c2.4 0 4.5-.8 5.9-2.2L15 16.5c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H4v2.3A9 9 0 0 0 12 21ZM7 13.7a5.4 5.4 0 0 1 0-3.4V8H4a9 9 0 0 0 0 8l3-2.3ZM12 6.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 4 8l3 2.3c.7-2.1 2.7-3.7 5-3.7Z" /> },
  youtube: { label: "YouTube", d: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10.2 9.3v5.4l4.6-2.7-4.6-2.7Z" fill="currentColor" /></> },
  tiktok: { label: "TikTok", d: <path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46M14 3c.4 2.6 2.1 4.2 5 4.4" /> },
  linkedin: { label: "LinkedIn", d: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10.5V17M7.5 7.3v.2M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.8 2.5-2.8s2.5 1 2.5 2.8V17" /></> },
};

export function SocialIcons({ social }: { social: Record<string, string> }) {
  const items = Object.entries(social ?? {}).filter(([k, v]) => PATHS[k] && typeof v === "string" && v.startsWith("http"));
  if (!items.length) return null;
  return (
    <ul className="social-icons">
      {items.map(([k, url]) => (
        <li key={k}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${PATHS[k].label} (opens in a new window)`} title={PATHS[k].label}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PATHS[k].d}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** NAPIT and MCS badges, the same size, with a shine passing across. Each opens the scheme's site in a new window. */
export function AccreditationBadges() {
  const badges = [
    { href: "https://www.napit.org.uk/", src: "/badges/napit.png", alt: "NAPIT registered", w: 500, h: 190 },
    { href: "https://mcscertified.com/", src: "/badges/mcs.png", alt: "MCS certified", w: 320, h: 406 },
  ];
  return (
    <div className="badges">
      {badges.map((b, i) => (
        <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" className="badge" aria-label={`${b.alt} (opens in a new window)`} style={{ ["--d" as string]: `${i * 1.4}s` }}>
          <img src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy" />
        </a>
      ))}
    </div>
  );
}
