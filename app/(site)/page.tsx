import Link from "next/link";
import { getFaqs, getProjects, getServices, getSettings, getTowns, getVideos } from "@/lib/data";
import { Faqs } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { AccreditationBadges } from "@/components/SocialIcons";
import { VideoRail } from "@/components/home/VideoRail";
import { EnterItem, Entrance, Reveal, Stagger, StaggerItem, Swoosh } from "@/components/motion/Reveal";
import { photoFor, priceFor } from "@/lib/photos";

export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

const SHORT: Record<string, string> = {
  "solar-panels": "Make your own clean power and cut your bills.",
  "battery-storage": "Store your solar and use it after dark.",
  "ev-charging": "Charge your car cheaply on your own driveway.",
  electrical: "Fuse boards, rewires, lighting and safety checks.",
  "heat-pumps": "Low-carbon heating, with the £7,500 grant.",
};
const ICON: Record<string, string> = { "solar-panels": "solar", "battery-storage": "battery", "ev-charging": "ev", electrical: "bulb", "heat-pumps": "heatpump" };

export default async function Home() {
  const [settings, services, projects, faqs, videos, towns] = await Promise.all([getSettings(), getServices(), getProjects(), getFaqs(), getVideos(), getTowns()]);
  const h = settings.home as Record<string, string>;
  const guide = (settings as Record<string, unknown>).price_guide as Record<string, unknown> | undefined;
  const phone = settings.company.phone;
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  const title = h.title || "Your trusted local solar & electrical installers.";
  const hl = h.highlight && title.includes(h.highlight) ? h.highlight : "";
  const [before, after] = hl ? title.split(hl) : [title, ""];
  const order = ["solar-panels", "battery-storage", "ev-charging", "electrical", "heat-pumps"];
  const rank = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : 99);
  const list = [...services].sort((a, b) => rank(a.slug) - rank(b.slug));

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="x-hero">
        <svg className="x-rings" viewBox="0 0 600 600" aria-hidden="true">
          <circle cx="300" cy="300" r="140" /><circle cx="300" cy="300" r="210" /><circle cx="300" cy="300" r="290" />
        </svg>
        <div className="wrap x-hero-grid">
          <Entrance className="x-hero-copy">
            <EnterItem><span className="x-pill"><i /> Trusted local installers · Lancing</span></EnterItem>
            <EnterItem>
              <h1>{before}{hl && <span className="x-hl">{hl}<Swoosh /></span>}{after}</h1>
            </EnterItem>
            <EnterItem><p className="x-lead">{h.subtitle}</p></EnterItem>
            <EnterItem className="x-btns">
              <a href="#quote" className="btn x-btn x-btn-volt"><span>Get a free quote</span><b aria-hidden="true">→</b></a>
              <a href={tel} className="btn x-btn x-btn-glass"><Icon name="phone" size={22} variant="inverse" /><span>{phone}</span></a>
            </EnterItem>
            <EnterItem className="x-trust">
              <span className="x-google"><b>{settings.google_rating.label}</b><span className="x-stars" aria-hidden="true">★★★★★</span><small>{settings.google_rating.count} Google reviews</small></span>
              <AccreditationBadges />
            </EnterItem>
          </Entrance>

          <Entrance className="x-hero-photos">
            <EnterItem from="right" className="x-ph x-ph-main"><img src={h.hero_image || "/photos/van.jpg"} alt="The Wavelength Electrical van out on a job" /></EnterItem>
            <EnterItem from="right" className="x-ph x-ph-side"><img src="/photos/roof.jpg" alt="One of our engineers on a roof" /></EnterItem>
            <EnterItem from="pop" className="x-sticker">Spot our van<br />around Lancing</EnterItem>
            <EnterItem from="pop" className="x-float"><Icon name="shield" size={34} variant="volt" /><span><b>Our own engineers</b><small>No subcontractors, ever</small></span></EnterItem>
          </Entrance>
        </div>
        <svg className="x-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 C240 10 420 10 720 46 S1200 90 1440 36 V90 H0Z" fill="#fff" />
          <path d="M0 50 C240 10 420 10 720 46 S1200 90 1440 36" fill="none" stroke="#F8EC62" strokeWidth="3" />
        </svg>
      </section>

      {/* ---------- Proof strip ---------- */}
      <section className="x-proof">
        <Stagger className="wrap x-proof-row">
          {[
            ["team", "Small local team", "The people who quote are the people who fit it"],
            ["shield", "MCS · NAPIT · RECC", "Approved, certified and fully insured"],
            ["star", `${settings.google_rating.label} on Google`, `Rated by ${settings.google_rating.count} local customers`],
            ["pin", "Based in Lancing", "Working right across Sussex"],
          ].map(([i, t, d]) => (
            <StaggerItem key={t} className="x-proof-item">
              <Icon name={i} size={52} variant="light" />
              <span><b>{t}</b><small>{d}</small></span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ---------- Services bento with price guide ---------- */}
      <section className="band x-services">
        <div className="wrap">
          <Reveal className="x-head">
            <span className="x-kicker">What we fit</span>
            <h2>Clean energy for your home. <span className="x-soft">Honest prices up front.</span></h2>
          </Reveal>
          <Stagger className="x-bento">
            {list.map((sv, i) => {
              const p = priceFor(guide, sv.slug);
              return (
                <StaggerItem key={sv.slug} className={`x-tile x-tile-${i}`}>
                  <Link href={`/${sv.slug}`} className="x-tile-in">
                    <span className="x-tile-photo"><img src={photoFor(sv.slug, sv.image_url)} alt="" loading="lazy" /></span>
                    <span className="x-tile-shade" />
                    <span className="x-tile-top">
                      <Icon name={ICON[sv.slug] ?? "wave"} size={48} variant="volt" />
                      {p && <span className="x-price"><small>Guide price</small><b>from {p.from}</b></span>}
                    </span>
                    <span className="x-tile-body">
                      <b className="x-tile-title">{sv.name}</b>
                      <span className="x-tile-text">{SHORT[sv.slug] ?? sv.tagline}</span>
                      <span className="x-tile-go">See prices &amp; details <i aria-hidden="true">→</i></span>
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
          {typeof guide?.note === "string" && <p className="x-note">{guide.note}</p>}
        </div>
      </section>

      {/* ---------- Local band ---------- */}
      <section className="x-local">
        <div className="wrap x-local-grid">
          <Reveal className="x-local-copy">
            <span className="x-kicker on-dark">Your local team</span>
            <h2>Local installers, <span className="x-volt">not a call centre.</span></h2>
            <p>We&rsquo;re a small team based in Lancing. You&rsquo;ll deal with the same faces from your first call to the day we switch you on.</p>
            {towns.length > 0 && (
              <div className="x-towns" aria-label="Towns we cover">
                {towns.slice(0, 10).map((t) => <Link key={t.slug} href={`/areas/${t.slug}`}><Icon name="pin" size={18} variant="inverse" />{t.name}</Link>)}
              </div>
            )}
            <Link href="/team" className="btn x-btn x-btn-volt"><span>Meet the team</span><b aria-hidden="true">→</b></Link>
          </Reveal>
          <Stagger className="x-local-photos">
            {["/photos/talk.jpg", "/photos/garage.jpg", "/photos/van-side.jpg"].map((src) => (
              <StaggerItem key={src} className="x-lp"><img src={src} alt="" loading="lazy" /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {videos.length > 0 && <VideoRail videos={videos} instagram={(settings.social as Record<string, string>).instagram || undefined} />}

      {/* ---------- Recent work ---------- */}
      {projects.length > 0 && (
        <section className="band x-work">
          <div className="wrap">
            <Reveal className="x-head x-head-row">
              <div><span className="x-kicker">Recent jobs</span><h2>Fitted by us, around Sussex.</h2></div>
              <Link href="/recent-work" className="btn x-btn x-btn-line"><span>See more of our work</span><b aria-hidden="true">→</b></Link>
            </Reveal>
            <Stagger className="x-work-grid">
              {projects.slice(0, 4).map((p, i) => (
                <StaggerItem key={p.id ?? i} className="x-job">
                  {p.photos?.[0] && <img src={p.photos[0].replace("/seed/", "/photos/")} alt={`${p.system ?? "Install"} in ${p.town ?? "Sussex"}`} loading="lazy" />}
                  <span className="x-job-cap"><b>{p.system}</b>{p.town && <small><Icon name="pin" size={16} variant="bare" />{p.town}</small>}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* ---------- How it works ---------- */}
      <section className="band x-how">
        <div className="wrap">
          <Reveal className="x-head x-center"><span className="x-kicker">Simple as 1, 2, 3</span><h2>How it works</h2></Reveal>
          <Stagger className="x-steps">
            {[
              ["phone", "Tell us what you need", "Use the short form below or give us a call."],
              ["home", "Free home visit", "We take a look and give you a fixed, itemised price."],
              ["solar", "We fit it", "Our own team, tidy work, all the paperwork done."],
            ].map(([i, t, d], n) => (
              <StaggerItem key={t} className="x-step">
                <span className="x-step-n">{n + 1}</span>
                <Icon name={i} size={64} variant={n === 1 ? "volt" : "dark"} />
                <b>{t}</b>
                <p>{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="band">
          <div className="wrap x-faq">
            <Reveal><span className="x-kicker">Questions</span><h2>Good to know</h2></Reveal>
            <Reveal delay={0.1}><Faqs items={faqs.map((f) => ({ q: f.question, a: f.answer }))} /></Reveal>
          </div>
        </section>
      )}
    </>
  );
}
