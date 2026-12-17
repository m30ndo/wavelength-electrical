import Link from "next/link";
import { getFaqs, getProjects, getServices, getSettings, getTowns, getVideos } from "@/lib/data";
import { Faqs } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { AccreditationBadges } from "@/components/SocialIcons";
import { VideoRail } from "@/components/home/VideoRail";
import { EnterItem, Entrance, Reveal, Stagger, StaggerItem, Swoosh } from "@/components/motion/Reveal";
import { photoFor, priceFor } from "@/lib/photos";
import { HeroMedia } from "@/components/x/HeroMedia";
import { NeedBar } from "@/components/x/NeedBar";
import { Odometer } from "@/components/x/Odometer";

const BRANDS = ["SolarEdge", "Tesla Powerwall", "Sigenergy", "DMEGC", "myenergi", "Hypervolt", "Ohme"];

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
      {/* ---------- Hero: background video, split headline, need bar ---------- */}
      <section className="xv-hero">
        <HeroMedia video={h.hero_video || undefined} poster={h.hero_image || "/photos/van.jpg"} />
        <div className="wrap xv-hero-in">
          <Entrance className="xv-split">
            <EnterItem className="xv-h1">
              <span className="x-pill"><i /> Trusted local installers · Lancing</span>
              <h1>{before}{hl && <span className="x-hl">{hl}<Swoosh /></span>}{after}</h1>
            </EnterItem>
            <EnterItem className="xv-side">
              <p className="x-lead">{h.subtitle}</p>
              <div className="x-btns">
                <a href="#quote" className="btn x-btn x-btn-volt"><span>Get a free quote</span><b aria-hidden="true">→</b></a>
                <a href={tel} className="btn x-btn x-btn-glass"><Icon name="phone" size={22} variant="inverse" /><span>{phone}</span></a>
              </div>
            </EnterItem>
          </Entrance>
          <Entrance className="xv-below">
            <EnterItem><NeedBar /></EnterItem>
            <EnterItem className="xv-trust">
              <span className="x-google"><b>{settings.google_rating.label}</b><span className="x-stars" aria-hidden="true">★★★★★</span><small>{settings.google_rating.count} Google reviews</small></span>
              <span className="xv-chip"><Icon name="shield" size={30} variant="volt" /><span><b>Our own engineers</b><small>No subcontractors, ever</small></span></span>
              <AccreditationBadges />
            </EnterItem>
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

      {/* ---------- Brands marquee ---------- */}
      <section className="xm" aria-label="Brands we fit">
        <p className="xm-label">Kit we trust and fit</p>
        <div className="xm-track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1}>
              {BRANDS.map((b) => <li key={b}><Icon name="wave" size={22} variant="bare" />{b}</li>)}
            </ul>
          ))}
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

      {/* ---------- Numbers ---------- */}
      <section className="band xs">
        <div className="wrap">
          <Stagger className="xs-grid">
            <StaggerItem className="xs-card xs-volt">
              <span className="xs-k">Google rating</span>
              <span className="xs-n"><Odometer to={settings.google_rating.count} /></span>
              <span className="xs-d">reviews, rated <b>{settings.google_rating.label}</b></span>
              <svg className="xs-dots" viewBox="0 0 200 120" aria-hidden="true">{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={10 + (i % 12) * 16} cy={12 + Math.floor(i / 12) * 22} r="5" />)}</svg>
            </StaggerItem>
            <StaggerItem className="xs-card">
              <span className="xs-k">In-house</span>
              <span className="xs-n"><Odometer to={100} suffix="%" /></span>
              <span className="xs-d">of jobs fitted by our own engineers</span>
            </StaggerItem>
            <StaggerItem className="xs-card">
              <span className="xs-k">Approved</span>
              <span className="xs-n"><Odometer to={3} /></span>
              <span className="xs-d">schemes: MCS, NAPIT and RECC</span>
            </StaggerItem>
            <StaggerItem className="xs-card xs-royal">
              <span className="xs-k">Local</span>
              <span className="xs-n"><Odometer to={Math.max(towns.length, 1)} />+</span>
              <span className="xs-d">Sussex towns covered from Lancing</span>
            </StaggerItem>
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

      {/* ---------- How it works: cards that pin and stack ---------- */}
      <section className="xk">
        <div className="wrap">
          <Reveal className="x-head x-center"><span className="x-kicker on-dark">Simple as 1, 2, 3</span><h2>How it works</h2></Reveal>
          <div className="xk-stack">
            {[
              ["phone", "Tell us what you need", "Use the short form or give us a call. A real person from the team rings you back, usually the same working day.", "/photos/talk.jpg", "g-royal"],
              ["home", "Free home visit", "We look at your roof, fuse board and energy use, then give you a fixed, itemised price. No pressure, no hard sell.", "/photos/roof.jpg", "g-bright"],
              ["solar", "We fit it, tidy and on time", "Our own engineers install everything, register it and walk you through the app before we leave.", "/photos/drone.jpg", "g-volt"],
            ].map(([i, t, d, img, g], n) => (
              <article key={t} className={`xk-card ${g}`} style={{ top: `calc(110px + ${n * 26}px)` }}>
                <div className="xk-copy">
                  <span className="xk-n">0{n + 1}</span>
                  <Icon name={i} size={64} variant={n === 2 ? "volt" : "dark"} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
                <div className="xk-photo"><img src={img} alt="" loading="lazy" /></div>
              </article>
            ))}
          </div>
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
