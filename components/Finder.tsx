"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "./Icon";
import { Bolt } from "./Logo";
import { BatteryBuddy, BoltMascot, ChargerBuddy, SunPanel } from "./Characters";
import { browserClient, hasSupabase } from "@/lib/supabase";
import { POSTCODE_RE } from "./PostcodeStart";

type FinderSettings = {
  show_prices: boolean;
  note: string;
  sizes: Record<string, number>;
  battery_kwh: Record<string, number>;
  prices: { solar_from: number; battery_from: number; ev_from: number };
};

const TECH = [
  { id: "solar", label: "Solar panels", icon: "solar", hint: "Make your own power" },
  { id: "battery", label: "Home battery", icon: "battery", hint: "Store it for later" },
  { id: "ev", label: "EV charger", icon: "ev", hint: "Charge at home" },
  { id: "heatpump", label: "Heat pump", icon: "heatpump", hint: "Low-carbon heating" },
  { id: "electrical", label: "Electrical work", icon: "bulb", hint: "Rewires, boards, lighting" },
  { id: "advice", label: "Not sure yet", icon: "ai", hint: "Advise me" },
];
const HOMES = [
  { id: "detached", label: "Detached" },
  { id: "semi", label: "Semi-detached" },
  { id: "terrace", label: "Terraced" },
  { id: "bungalow", label: "Bungalow" },
  { id: "flat", label: "Flat" },
  { id: "business", label: "Business" },
];
const OWNER = [
  { id: "own", label: "Yes, I own it", icon: "home" },
  { id: "landlord", label: "I'm the landlord", icon: "quote" },
  { id: "rent", label: "I rent it", icon: "mail" },
];
const BEDS = ["1", "2", "3", "4", "5"];
const ROOF = [
  { id: "south", label: "South", hint: "Best for solar", rot: 180 },
  { id: "east-west", label: "East or west", hint: "Still works well", rot: 90 },
  { id: "north", label: "North", hint: "We'll check options", rot: 0 },
  { id: "unsure", label: "Not sure", hint: "We'll work it out", rot: -1 },
];
const SHADE = [
  { id: "none", label: "No shade" },
  { id: "some", label: "A little" },
  { id: "lots", label: "Quite a lot" },
];
const BILLS = [
  { id: "Under £80", label: "Under £80" },
  { id: "£80 to £150", label: "£80–£150" },
  { id: "£150 to £250", label: "£150–£250" },
  { id: "Over £250", label: "Over £250" },
  { id: "Not sure", label: "Not sure" },
];
const WHEN = [
  { id: "As soon as possible", label: "As soon as possible", icon: "ev" },
  { id: "In the next 3 months", label: "Within 3 months", icon: "calendar" },
  { id: "In 3 to 12 months", label: "3 to 12 months", icon: "calendar" },
  { id: "Just researching", label: "Just researching", icon: "seo" },
];
const STEPS = ["Your postcode", "Your interests", "Your home", "Your energy", "Your details"];
const ART = [SunPanel, BoltMascot, BatteryBuddy, SunPanel, ChargerBuddy];

function Choice({ on, onClick, children, sm }: { on: boolean; onClick: () => void; children: React.ReactNode; sm?: boolean }) {
  return (
    <button type="button" className={`choice ${sm ? "sm" : ""}`} aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

function House({ storeys = 2, wide = false, flat = false, bungalow = false, shop = false, on = false }: { storeys?: number; wide?: boolean; flat?: boolean; bungalow?: boolean; shop?: boolean; on?: boolean }) {
  const fill = on ? "#F8EC62" : "#DDE4EC";
  return (
    <svg width="64" height="52" viewBox="0 0 64 52" aria-hidden="true">
      <ellipse cx="32" cy="49" rx="26" ry="3" fill="#0B1F3F" opacity=".12" />
      {flat ? (
        <>
          <rect x="18" y="6" width="28" height="42" rx="3" fill="#fff" stroke="#0B1F3F" strokeWidth="2.6" />
          {[12, 22, 32].map((y) => <g key={y}><rect x="23" y={y} width="7" height="6" rx="1.5" fill={fill} stroke="#0B1F3F" strokeWidth="1.6" /><rect x="34" y={y} width="7" height="6" rx="1.5" fill={fill} stroke="#0B1F3F" strokeWidth="1.6" /></g>)}
        </>
      ) : shop ? (
        <>
          <rect x="10" y="18" width="44" height="30" rx="3" fill="#fff" stroke="#0B1F3F" strokeWidth="2.6" />
          <path d="M8 18 h48 l-4 -10 h-40 z" fill={fill} stroke="#0B1F3F" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="16" y="26" width="16" height="12" rx="2" fill="#BFD9FA" stroke="#0B1F3F" strokeWidth="1.6" />
          <rect x="38" y="28" width="10" height="20" rx="2" fill="#0032A1" />
        </>
      ) : (
        <>
          <rect x={wide ? 8 : 14} y={bungalow ? 28 : 20} width={wide ? 48 : 36} height={bungalow ? 20 : 28} rx="3" fill="#fff" stroke="#0B1F3F" strokeWidth="2.6" />
          <path d={`M${wide ? 4 : 10} ${bungalow ? 30 : 22} L32 ${bungalow ? 12 : 4} L${wide ? 60 : 54} ${bungalow ? 30 : 22} Z`} fill={fill} stroke="#0B1F3F" strokeWidth="2.6" strokeLinejoin="round" />
          {storeys > 1 && !bungalow && <path d={`M${wide ? 8 : 14} 34 H${wide ? 56 : 50}`} stroke="#0B1F3F" strokeWidth="1" opacity=".2" />}
          <rect x="28" y="36" width="8" height="12" rx="2" fill="#0032A1" />
          {wide && <path d="M32 20 V48" stroke="#0B1F3F" strokeWidth="2" strokeDasharray="3 2" />}
        </>
      )}
    </svg>
  );
}


export function Finder({ initialPostcode, initialTech, settings, phone }: { initialPostcode?: string; initialTech?: string; settings: FinderSettings; phone: string }) {
  const [step, setStep] = useState(initialPostcode && POSTCODE_RE.test(initialPostcode) ? 1 : 0);
  const [dir, setDir] = useState(1);
  const [postcode, setPostcode] = useState(initialPostcode ?? "");
  const [tech, setTech] = useState<string[]>(initialTech ? [initialTech] : []);
  const [home, setHome] = useState("");
  const [beds, setBeds] = useState("");
  const [owner, setOwner] = useState("");
  const [roof, setRoof] = useState("");
  const [shade, setShade] = useState("");
  const [bill, setBill] = useState("");
  const [hasSolar, setHasSolar] = useState<boolean | null>(null);
  const [ev, setEv] = useState<boolean | null>(null);
  const [when, setWhen] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const wantsSolar = tech.includes("solar") || tech.includes("advice");

  const rec = useMemo(() => {
    const b = beds || "3";
    const kwp = settings.sizes[b] ?? 4.4;
    const panels = Math.round((kwp * 1000) / 440);
    const kwh = settings.battery_kwh[b] ?? 10;
    const out: { icon: string; title: string; text: string }[] = [];
    if (wantsSolar && !hasSolar)
      out.push({ icon: "solar", title: `Around ${kwp.toFixed(1)} kWp of solar`, text: `Roughly ${panels} panels for a ${b === "5" ? "5+" : b}-bedroom home${roof === "east-west" ? ", split across east and west roofs to catch morning and evening sun" : roof === "north" ? "; north roofs need a closer look, so we'll check flat-roof or garage options" : ""}.` });
    if (tech.includes("battery") || (wantsSolar && bill && bill !== "Under £80"))
      out.push({ icon: "battery", title: `A ${kwh} kWh home battery`, text: hasSolar ? "Added to your existing panels so you use more of your own power." : "Stores daytime solar for the evening and can charge on cheaper overnight rates." });
    if (tech.includes("ev") || ev) out.push({ icon: "ev", title: "A smart EV charger", text: wantsSolar ? "One that can charge your car from surplus solar." : "Set up to charge on the cheapest overnight rates." });
    if (tech.includes("heatpump")) out.push({ icon: "heatpump", title: "A heat pump assessment", text: "We'll look at your heating and insulation and plan it with our heat pump partners." });
    if (tech.includes("electrical")) out.push({ icon: "bulb", title: "Electrical survey", text: "We'll check your consumer unit and wiring and quote for the work you need." });
    if (shade === "lots") out.push({ icon: "seo", title: "Shade check", text: "Panel optimisers can keep output up where part of the roof is shaded." });
    return { kwp, panels, kwh, out };
  }, [beds, settings, wantsSolar, hasSolar, roof, tech, bill, ev, shade]);

  const canNext = [
    POSTCODE_RE.test(postcode.trim()),
    tech.length > 0,
    Boolean(home && (home === "business" || beds) && owner),
    (!wantsSolar || Boolean(roof && shade && hasSolar !== null)) && Boolean(bill && ev !== null && when),
    Boolean(contact.name && (contact.email || contact.phone) && consent),
  ][Math.min(step, 4)];

  const go = (n: number) => { setDir(n > step ? 1 : -1); setStep(n); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); };

  async function submit() {
    setSending(true);
    setError("");
    const row = {
      postcode: postcode.trim().toUpperCase(), interests: tech, property_type: home, bedrooms: beds ? Number(beds) : null, ownership: owner,
      roof_direction: roof || null, roof_shading: shade || null, monthly_bill: bill || null, has_solar: hasSolar, ev_owner: ev, timeframe: when || null,
      name: contact.name, email: contact.email || null, phone: contact.phone || null, message: contact.message || null, source: "website finder",
      recommendation: { kwp: rec.kwp, panels: rec.panels, battery_kwh: rec.kwh, items: rec.out.map((o) => o.title) },
    };
    try {
      if (hasSupabase) {
        const { error } = await browserClient().from("enquiries").insert(row);
        if (error) throw error;
      }
      go(5);
    } catch {
      setError(`Sorry, that didn't send. Please try again or call us on ${phone}.`);
    } finally {
      setSending(false);
    }
  }

  const toggle = (id: string) => setTech((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));
  const Art = ART[Math.min(step, 4)];

  if (step === 5)
    return (
      <div className="finder done">
        <div className="finder-card step-anim" style={{ textAlign: "center" }}>
          <div className="confetti" aria-hidden="true">{Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ left: `${(i * 7.3) % 100}%`, animationDelay: `${(i % 7) * 0.12}s`, background: i % 3 ? "var(--volt)" : "var(--bright)" }} />)}</div>
          <BoltMascot size={150} />
          <span className="eyebrow">Your energy plan · {postcode.toUpperCase()}</span>
          <h2 style={{ margin: "10px 0 8px" }}>Thanks {contact.name.split(" ")[0]}, here's what we'd suggest.</h2>
          <p className="muted">An engineer will be in touch to book your free survey.</p>
          <div className="plan-list">
            {rec.out.map((o, i) => (
              <div key={o.title} className="plan-item" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                <Icon name={o.icon} size={56} />
                <div><h3>{o.title}</h3><p className="muted">{o.text}</p></div>
              </div>
            ))}
            {rec.out.length === 0 && <p>We'll talk through the options with you on the phone.</p>}
          </div>
          <p className="muted" style={{ fontSize: 14 }}>{settings.note}</p>
          {!hasSupabase && <p style={{ fontSize: 13, color: "#a33" }}>Demo mode: this enquiry was not saved because the site isn't connected to Supabase.</p>}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
            <Link href="/our-systems" className="btn btn-royal">See the kit we fit</Link>
            <Link href="/knowledge-hub" className="btn btn-outline">Read our guides</Link>
          </div>
        </div>
      </div>
    );

  return (
    <div className="finder">
      <aside className="finder-side">
        <div className="finder-art" key={step}><Art size={200} /></div>
        <ol className="finder-steps">
          {STEPS.map((l, i) => (
            <li key={l} className={i < step ? "done" : i === step ? "on" : ""}>
              <span className="dot">{i < step ? "✓" : i + 1}</span>
              {i < step ? <button type="button" onClick={() => go(i)}>{l}</button> : <span>{l}</span>}
            </li>
          ))}
        </ol>
        <p className="finder-foot">Free · Two minutes · No obligation<br />Rather talk? <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p>
      </aside>

      <div className="finder-card">
        <div className="finder-progress" aria-hidden="true"><i style={{ width: `${((step + 1) / 5) * 100}%` }} /></div>
        <div key={step} className={`step-anim ${dir < 0 ? "back" : ""}`}>
          <p className="eyebrow">Step {step + 1} of 5</p>

          {step === 0 && (
            <div className="q">
              <h2>Where's the home?</h2>
              <p className="muted">We cover Lancing, Worthing, Shoreham, Brighton and Hove and across West Sussex.</p>
              <div className="postcode" style={{ boxShadow: "none", border: "2px solid var(--line)" }}>
                <input value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="e.g. BN15 8TU" autoComplete="postal-code" aria-label="Postcode" onKeyDown={(e) => e.key === "Enter" && canNext && go(1)} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="q">
              <h2>What are you interested in?</h2>
              <p className="muted">Pick as many as you like.</p>
              <div className="choice-grid g3c">
                {TECH.map((t) => (
                  <Choice key={t.id} on={tech.includes(t.id)} onClick={() => toggle(t.id)}>
                    <Icon name={t.icon} size={56} variant={tech.includes(t.id) ? "volt" : "dark"} />
                    {t.label}
                    <small>{t.hint}</small>
                  </Choice>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="q">
              <h2>Tell us about your home.</h2>
              <h3>What type of property is it?</h3>
              <div className="choice-grid g3c">
                {HOMES.map((h) => (
                  <Choice key={h.id} on={home === h.id} onClick={() => setHome(h.id)}>
                    <House on={home === h.id} wide={h.id === "semi"} flat={h.id === "flat"} bungalow={h.id === "bungalow"} shop={h.id === "business"} storeys={h.id === "terrace" ? 2 : 2} />
                    {h.label}
                  </Choice>
                ))}
              </div>
              {home && home !== "business" && (
                <div className="reveal">
                  <h3>How many bedrooms?</h3>
                  <div className="choice-grid g5c">
                    {BEDS.map((b) => (
                      <Choice sm key={b} on={beds === b} onClick={() => setBeds(b)}>
                        <span className="big-num">{b === "5" ? "5+" : b}</span>
                      </Choice>
                    ))}
                  </div>
                </div>
              )}
              <h3>Do you own the property?</h3>
              <div className="choice-grid g3c">
                {OWNER.map((o) => (
                  <Choice sm key={o.id} on={owner === o.id} onClick={() => setOwner(o.id)}>
                    <Icon name={o.icon} size={36} variant={owner === o.id ? "volt" : "light"} />
                    {o.label}
                  </Choice>
                ))}
              </div>
              {owner === "rent" && <p className="hint-note">No problem: we'll need your landlord's permission before any work, and we're happy to help with that conversation.</p>}
            </div>
          )}

          {step === 3 && (
            <div className="q">
              <h2>{wantsSolar ? "Your roof and your energy." : "A bit about your energy."}</h2>
              {wantsSolar && (
                <>
                  <h3>Which way does your main roof face?</h3>
                  <div className="choice-grid g4c">
                    {ROOF.map((r) => (
                      <Choice key={r.id} on={roof === r.id} onClick={() => setRoof(r.id)}>
                        <span className="compass" aria-hidden="true">
                          {r.rot >= 0 ? <svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" fill="#fff" stroke="#0B1F3F" strokeWidth="2.4" /><path d="M22 8 L27 22 L22 20 L17 22 Z" fill={roof === r.id ? "#F8EC62" : "#2B7DE1"} stroke="#0B1F3F" strokeWidth="1.8" transform={`rotate(${r.rot} 22 22)`} /><text x="22" y="40" textAnchor="middle" fontSize="7" fontWeight="800" fill="#0B1F3F">N</text></svg> : <Icon name="ai" size={44} variant={roof === r.id ? "volt" : "light"} />}
                        </span>
                        {r.label}
                        <small>{r.hint}</small>
                      </Choice>
                    ))}
                  </div>
                  <h3>Any shade from trees or buildings?</h3>
                  <div className="choice-grid g3c">
                    {SHADE.map((r) => <Choice sm key={r.id} on={shade === r.id} onClick={() => setShade(r.id)}>{r.label}</Choice>)}
                  </div>
                  <h3>Do you already have solar panels?</h3>
                  <div className="choice-grid g2c">
                    <Choice sm on={hasSolar === false} onClick={() => setHasSolar(false)}>No, not yet</Choice>
                    <Choice sm on={hasSolar === true} onClick={() => setHasSolar(true)}>Yes, I have panels</Choice>
                  </div>
                </>
              )}
              <h3>Roughly what's your monthly electricity bill?</h3>
              <div className="choice-grid g5c">
                {BILLS.map((b) => <Choice sm key={b.id} on={bill === b.id} onClick={() => setBill(b.id)}>{b.label}</Choice>)}
              </div>
              <h3>Do you have, or plan to get, an electric car?</h3>
              <div className="choice-grid g2c">
                <Choice sm on={ev === true} onClick={() => setEv(true)}><Icon name="ev" size={32} variant={ev === true ? "volt" : "light"} /> Yes</Choice>
                <Choice sm on={ev === false} onClick={() => setEv(false)}>No</Choice>
              </div>
              <h3>When are you hoping to get this done?</h3>
              <div className="choice-grid g4c">
                {WHEN.map((w) => <Choice sm key={w.id} on={when === w.id} onClick={() => setWhen(w.id)}>{w.label}</Choice>)}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="q">
              <h2>Where should we send your plan?</h2>
              <div className="grid g2">
                <label className="field">Your name<input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} autoComplete="name" /></label>
                <label className="field">Phone<input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} autoComplete="tel" inputMode="tel" /></label>
              </div>
              <label className="field">Email<input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} autoComplete="email" /></label>
              <label className="field">Anything else we should know? (optional)<textarea value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} /></label>
              <button type="button" className="choice sm consent" aria-pressed={consent} onClick={() => setConsent(!consent)}>
                I'm happy for Wavelength Electrical to contact me about this enquiry.
              </button>
              {error && <p role="alert" style={{ color: "#a33", fontWeight: 600 }}>{error}</p>}
            </div>
          )}
        </div>

        <div className="flow-nav">
          {step > 0 ? <button type="button" className="btn btn-outline" onClick={() => go(step - 1)}>← Back</button> : <span />}
          {step < 4 ? (
            <button type="button" className={`btn btn-volt ${canNext ? "ready" : ""}`} disabled={!canNext} style={{ opacity: canNext ? 1 : 0.45 }} onClick={() => canNext && go(step + 1)}>
              Continue →
            </button>
          ) : (
            <button type="button" className={`btn btn-volt ${canNext ? "ready" : ""}`} disabled={!canNext || sending} style={{ opacity: canNext ? 1 : 0.45 }} onClick={submit}>
              {sending ? "Sending…" : "See my energy plan"} <Bolt size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
