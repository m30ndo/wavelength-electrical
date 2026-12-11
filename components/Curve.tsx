/** A soft arc between sections. Put inside a `.has-curve` section; `fill` is the colour of the next section. */
export function Curve({ fill = "var(--cream)", top = false }: { fill?: string; top?: boolean }) {
  return (
    <svg className={`curve ${top ? "curve-t" : "curve-b"}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 90 L0 58 C 360 -10 1080 -10 1440 40 L1440 90 Z" fill={fill} />
    </svg>
  );
}
