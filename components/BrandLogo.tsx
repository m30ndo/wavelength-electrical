/* eslint-disable @next/next/no-img-element */
export default function BrandLogo({ brand, url, size = "md" }: { brand: string; url?: string | null; size?: "sm" | "md" }) {
  if (!url) return null;
  return (
    <span className={`brand-logo ${size}`}>
      <img src={url} alt={`${brand} logo`} loading="lazy" />
    </span>
  );
}
