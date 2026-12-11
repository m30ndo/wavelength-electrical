/** The marching yellow "power line": a gentle wave with small nodes, used as a divider around the site. */
export function EnergyRule({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const d = "M0,20 C100,4 200,4 300,20 S500,36 600,20 S800,4 900,20 S1100,36 1200,20";
  return (
    <div className={`erule ${dark ? "dark" : ""} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none">
        {!dark && <path d={d} className="erule-case" vectorEffect="non-scaling-stroke" />}
        <path d={d} className="erule-ant" vectorEffect="non-scaling-stroke" />
      </svg>
      <i style={{ left: "25%" }} /><i style={{ left: "50%" }} /><i style={{ left: "75%" }} />
    </div>
  );
}
