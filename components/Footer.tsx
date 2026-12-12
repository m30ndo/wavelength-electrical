import Link from "next/link";
import { LogoMark } from "./Logo";
import { EnergyRule } from "./EnergyRule";
import { AccreditationBadges, SocialIcons } from "./SocialIcons";
import type { Service, Settings, Town } from "@/lib/data";

export function Footer({ settings, services, towns }: { settings: Settings; services: Service[]; towns: Town[] }) {
  const c = settings.company;
  const s = settings.social as Record<string, string>;
  return (
    <>
    <svg className="curve" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", marginBottom: -1 }}>
      <path d="M0 90 L0 58 C 360 -10 1080 -10 1440 40 L1440 90 Z" fill="#06132a" />
    </svg>
    <footer className="footer">
      <div className="wrap">
        <EnergyRule dark className="foot-rule" />
        <div className="grid g4" style={{ gap: 32 }}>
          <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
            <LogoMark size={72} id="ftr" />
            <p>Sussex renewable energy, fitted by our own engineers.</p>
            <p>
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} style={{ font: "800 20px var(--head)", color: "#fff" }}>
                {c.phone}
              </a>
              {c.email && (
                <>
                  <br />
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </>
              )}
            </p>
            <SocialIcons social={s} />
            <AccreditationBadges />
          </div>
          <div>
            <h4>What we fit</h4>
            <ul>
              {services.map((x) => (
                <li key={x.slug}>
                  <Link href={`/${x.slug}`}>{x.name}</Link>
                </li>
              ))}
              <li><Link href="/our-systems">Our systems</Link></li>
            </ul>
          </div>
          <div>
            <h4>Wavelength</h4>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/team">The team</Link></li>
              <li><Link href="/recent-work">Recent work</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              {s.instagram && <li><a href={s.instagram}>Instagram</a></li>}
              {s.facebook && <li><a href={s.facebook}>Facebook</a></li>}
            </ul>
          </div>
          <div>
            <h4>Areas we cover</h4>
            <ul>
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link href={`/areas/${t.slug}`}>{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span className="foot-legal">
            <Link href="/hub/login" className="staff-bolt" aria-label="Staff login" title="Staff login" rel="nofollow" prefetch={false}>
              <svg viewBox="80 50 56 112" width="14" height="28" aria-hidden="true"><path d="M118,52 L82,108 L104,108 L90,160 L134,94 L111,94 L130,52 Z" fill="#F8EC62" stroke="#0B1F3F" strokeWidth="5" strokeLinejoin="round" /></svg>
            </Link>
            {c.legal} · VAT {c.vat} · {c.address}
          </span>
          <span>{(settings.accreditations as string[]).join(" · ")}</span>
        </div>
      </div>
    </footer>
    </>
  );
}
