import { Icon } from "./Icon";

const ABOUT: Record<string, string> = {
  MCS: "The Microgeneration Certification Scheme, the quality standard for small-scale renewables. You need an MCS installation to be paid for exported solar and to claim heat pump grants.",
  RECC: "The Renewable Energy Consumer Code, a consumer protection code for renewables, with clear rules on quotes, deposits and contracts.",
  NAPIT: "A government-approved scheme for electricians, so our work is checked and we can self-certify it under Building Regulations.",
  "Fully insured": "Full public liability and workmanship cover on every job, big or small.",
};

/** What each accreditation means, in plain English. */
export function Accreditations({ list }: { list: string[] }) {
  return (
    <div className="accred">
      {list.map((a) => (
        <div key={a} className="accred-card rv">
          <Icon name="shield" size={54} variant={a === "MCS" ? "volt" : "dark"} />
          <h3>{a}</h3>
          <p>{ABOUT[a] ?? ""}</p>
        </div>
      ))}
    </div>
  );
}
