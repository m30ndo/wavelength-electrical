import Link from "next/link";
import { getFaqs, getProjects, getServices, getSettings, getVideos } from "@/lib/data";
import { VideoRail } from "@/components/home/VideoRail";
import { Faqs } from "@/components/Blocks";
import { AccreditationBadges } from "@/components/SocialIcons";
import { photoFor, priceFor } from "@/lib/photos";

export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

const SHORT: Record<string, string> = {
  "solar-panels": "Make your own clean power and cut your bills.",
  "battery-storage": "Store your solar and use it in the evening.",
  "ev-charging": "Charge your car cheaply on your own driveway.",
  electrical: "Fuse boards, rewires, lighting and safety checks.",
  "heat-pumps": "Low-carbon heating, with the £7,500 grant.",
};

export default async function Home() {
  const [settings, services, projects, faqs, videos] = await Promise.all([getSettings(), getServices(), getProjects(), getFaqs(), getVideos()]);
  const h = settings.home as Record<string, string>;
  const guide = (settings as Record<string, unknown>).price_guide as Record<string, unknown> | undefined;
  const tel = `tel:${settings.company.phone.replace(/\s/g, "")}`;
  const title = h.title || "Your trusted local solar & electrical installers.";
  const hl = h.highlight && title.includes(h.highlight) ? h.highlight : "";
  const [before, after] = hl ? title.split(hl) : [title, ""];
  const order = ["solar-panels", "battery-storage", "ev-charging", "electrical", "heat-pumps"];
  const rank = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : 99);
  const list = [...services].sort((a, b) => rank(a.slug) - rank(b.slug));

  return (
    <>
      <section className="hero-local">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="tag-leaf">{h.eyebrow || "Trusted local installers"}</span>
            <h1>{before}{hl && <span className="hl">{hl}</span>}{after}</h1>
            <p className="lead">{h.subtitle}</p>
            <div className="hero-btns">
              <a href="#quote" className="btn btn-leaf">Get a free quote</a>
              <a href={tel} className="btn btn-line">Call {settings.company.phone}</a>
            </div>
            <div className="hero-trust">
              <span className="g-rating"><b>{settings.google_rating.label}</b><span className="stars">★★★★★</span><small>{settings.google_rating.count} Google reviews</small></span>
              <AccreditationBadges />
            </div>
          </div>
          <div className="hero-photos">
            <figure className="hp-main"><img src={h.hero_image || "/photos/van.jpg"} alt="The Wavelength Electrical van on a job in Sussex" /></figure>
            <figure className="hp-a"><img src="/photos/roof.jpg" alt="One of our engineers on site" /></figure>
            <figure className="hp-b"><img src="/photos/drone.jpg" alt="Solar panels we fitted, seen from above" /></figure>
            <span className="hp-sticker">Spot our van<br />around Lancing!</span>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head-c">
            <span className="tag-leaf">What we fit</span>
            <h2>Clean energy for your home, with an honest price guide.</h2>
          </div>
          <div className="svc-grid">
            {list.map((sv) => {
              const p = priceFor(guide, sv.slug);
              return (
                <Link key={sv.slug} href={`/${sv.slug}`} className={`svc-card ${sv.slug === "heat-pumps" ? "minor" : ""}`}>
                  <div className="svc-photo"><img src={photoFor(sv.slug, sv.image_url)} alt="" loading="lazy" /></div>
                  <div className="svc-body">
                    <h3>{sv.name}</h3>
                    <p>{SHORT[sv.slug] ?? sv.tagline}</p>
                    {p && (
                      <div className="price-chip">
                        <small>Guide price</small>
                        <b>from {p.from}</b>
                        {p.typical && <span>{p.typical}</span>}
                      </div>
                    )}
                    <span className="go">See prices &amp; details →</span>
                  </div>
                </Link>
              );
            })}
          </div>
          {typeof guide?.note === "string" && <p className="price-note">{guide.note}</p>}
        </div>
      </section>

      <section className="band leafy">
        <div className="wrap local-grid">
          <div className="local-photos">
            <img src="/photos/talk.jpg" alt="Our engineer explaining a battery install" loading="lazy" />
            <img src="/photos/garage.jpg" alt="On site at a customer's home" loading="lazy" />
            <img src="/photos/van-side.jpg" alt="Our van" loading="lazy" />
          </div>
          <div className="local-copy">
            <span className="tag-leaf on-leaf">Your local team</span>
            <h2>Local installers, not a call centre.</h2>
            <ul className="big-ticks">
              <li><b>Based in Lancing.</b> We work across Sussex and we&rsquo;re never far away.</li>
              <li><b>Our own engineers.</b> The people who quote are the people who fit it.</li>
              <li><b>Kit we&rsquo;d fit at home.</b> Reliable, efficient and good for the planet.</li>
            </ul>
            <Link href="/team" className="btn btn-white">Meet the team</Link>
          </div>
        </div>
      </section>

      {videos.length > 0 && <VideoRail videos={videos} instagram={(settings.social as Record<string, string>).instagram || undefined} />}

      {projects.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="section-head">
              <div className="head-l"><span className="tag-leaf">Recent jobs</span><h2>Fitted by us, around Sussex.</h2></div>
              <Link href="/recent-work" className="btn btn-line btn-sm">See more of our work →</Link>
            </div>
            <div className="work-grid">
              {projects.slice(0, 4).map((p, i) => (
                <figure key={p.id ?? i} className="work">
                  {p.photos?.[0] && <img src={p.photos[0].replace("/seed/", "/photos/")} alt={`${p.system ?? "Install"} in ${p.town ?? "Sussex"}`} loading="lazy" />}
                  <figcaption><b>{p.system}</b>{p.town && <span>📍 {p.town}</span>}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band cream">
        <div className="wrap">
          <div className="head-c"><span className="tag-leaf">Simple as 1, 2, 3</span><h2>How it works</h2></div>
          <ol className="steps3">
            <li><span>1</span><b>Tell us what you need</b><p>Use the form below or give us a call.</p></li>
            <li><span>2</span><b>Free home visit</b><p>We take a look and give you a fixed price.</p></li>
            <li><span>3</span><b>We fit it</b><p>Our own team, tidy work, all paperwork done.</p></li>
          </ol>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="band">
          <div className="wrap faq-wrap">
            <div className="head-l"><span className="tag-leaf">Questions</span><h2>Good to know</h2></div>
            <Faqs items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
          </div>
        </section>
      )}
    </>
  );
}
