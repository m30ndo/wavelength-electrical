/* Wavelength's own character set: flat, friendly shapes with faces, in brand colours.
   Each sits on a soft ground shadow. Animations live in globals.css (.bob, .spin, .rays). */

const NAVY = "#0B1F3F";
const ROYAL = "#0032A1";
const BRIGHT = "#2B7DE1";
const VOLT = "#F8EC62";
const SKY = "#BFD9FA";
const MIST = "#DDE4EC";
const WHITE = "#FFFFFF";

function Face({ x, y, s = 1, happy = true }: { x: number; y: number; s?: number; happy?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={3.2} strokeLinecap="round" fill="none">
      {happy ? (
        <>
          <path d="M-14 -4 q5 -6 10 0" />
          <path d="M4 -4 q5 -6 10 0" />
        </>
      ) : (
        <>
          <circle cx={-9} cy={-4} r={2.6} fill={NAVY} stroke="none" />
          <circle cx={9} cy={-4} r={2.6} fill={NAVY} stroke="none" />
        </>
      )}
      <path d="M-8 6 q8 8 16 0" />
      <circle cx={-17} cy={5} r={3.2} fill="#FF9DB5" stroke="none" opacity={0.7} />
      <circle cx={17} cy={5} r={3.2} fill="#FF9DB5" stroke="none" opacity={0.7} />
    </g>
  );
}

const Shadow = ({ cx, cy, rx }: { cx: number; cy: number; rx: number }) => <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.14} fill={NAVY} opacity={0.12} />;

type P = { size?: number; className?: string };

export function SunPanel({ size = 220, className }: P) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} className={className} aria-hidden="true">
      <Shadow cx={120} cy={186} rx={92} />
      <g className="rays" style={{ transformOrigin: "156px 66px" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={153} y={8} width={7} height={18} rx={3.5} fill={VOLT} stroke={NAVY} strokeWidth={2} transform={`rotate(${i * 30} 156 66)`} />
        ))}
      </g>
      <circle cx={156} cy={66} r={36} fill={VOLT} stroke={NAVY} strokeWidth={3} />
      <Face x={156} y={68} s={1.05} />
      <g className="bob">
        <path d="M40 112 L184 112 L206 172 L22 172 Z" fill={ROYAL} stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M34 132 H192 M28 152 H199 M76 112 L66 172 M112 112 L112 172 M148 112 L158 172" stroke={BRIGHT} strokeWidth={3} />
        <path d="M48 118 L70 118 L64 128 L44 128 Z" fill={WHITE} opacity={0.35} />
      </g>
    </svg>
  );
}

export function BatteryBuddy({ size = 220, className }: P) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} className={className} aria-hidden="true">
      <Shadow cx={120} cy={188} rx={70} />
      <g className="bob">
        <rect x={102} y={14} width={36} height={16} rx={6} fill={ROYAL} stroke={NAVY} strokeWidth={3} />
        <rect x={72} y={26} width={96} height={156} rx={22} fill={BRIGHT} stroke={NAVY} strokeWidth={3.5} />
        <rect x={84} y={38} width={72} height={132} rx={14} fill={SKY} />
        <rect className="fill-up" x={84} y={92} width={72} height={78} rx={14} fill={VOLT} />
        <rect x={84} y={38} width={72} height={132} rx={14} fill="none" stroke={NAVY} strokeWidth={3} />
        <path d="M126 104 L108 134 H122 L114 158 L136 124 H122 L130 104 Z" fill={WHITE} stroke={NAVY} strokeWidth={2.6} strokeLinejoin="round" />
        <Face x={120} y={66} s={0.95} />
        <path d="M72 100 q-22 -6 -26 -26" stroke={NAVY} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <path d="M168 100 q22 6 26 26" stroke={NAVY} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ChargerBuddy({ size = 220, className }: P) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} className={className} aria-hidden="true">
      <Shadow cx={120} cy={188} rx={84} />
      <g className="bob">
        <rect x={56} y={22} width={92} height={136} rx={24} fill={ROYAL} stroke={NAVY} strokeWidth={3.5} />
        <rect x={70} y={38} width={64} height={52} rx={12} fill={SKY} stroke={NAVY} strokeWidth={3} />
        <Face x={102} y={66} s={0.8} />
        <circle cx={102} cy={120} r={12} fill={VOLT} stroke={NAVY} strokeWidth={3} />
        <path d="M148 120 C 196 120 206 140 198 170" stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" />
        <rect x={182} y={164} width={32} height={20} rx={7} fill={VOLT} stroke={NAVY} strokeWidth={3} transform="rotate(-14 198 174)" />
      </g>
    </svg>
  );
}

export function HeatPumpBuddy({ size = 220, className }: P) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} className={className} aria-hidden="true">
      <Shadow cx={120} cy={186} rx={96} />
      <g className="bob">
        <rect x={30} y={52} width={180} height={116} rx={22} fill={WHITE} stroke={NAVY} strokeWidth={3.5} />
        <circle cx={156} cy={110} r={40} fill={SKY} stroke={NAVY} strokeWidth={3} />
        <g className="spin" style={{ transformOrigin: "156px 110px" }}>
          {[0, 120, 240].map((a) => (
            <path key={a} d="M156 110 C 150 90 160 78 172 80 C 170 94 166 104 156 110 Z" fill={BRIGHT} stroke={NAVY} strokeWidth={2.4} transform={`rotate(${a} 156 110)`} />
          ))}
          <circle cx={156} cy={110} r={7} fill={VOLT} stroke={NAVY} strokeWidth={2.4} />
        </g>
        <Face x={78} y={104} s={0.95} />
        <path d="M52 140 H100 M52 150 H92" stroke={SKY} strokeWidth={5} strokeLinecap="round" />
        <rect x={54} y={166} width={16} height={12} rx={3} fill={NAVY} />
        <rect x={170} y={166} width={16} height={12} rx={3} fill={NAVY} />
      </g>
    </svg>
  );
}

export function BulbBuddy({ size = 220, className }: P) {
  return (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} className={className} aria-hidden="true">
      <Shadow cx={120} cy={188} rx={60} />
      <g className="rays" style={{ transformOrigin: "120px 78px" }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x={117} y={2} width={6} height={16} rx={3} fill={VOLT} stroke={NAVY} strokeWidth={1.8} transform={`rotate(${i * 45} 120 78)`} />
        ))}
      </g>
      <g className="bob">
        <path d="M120 24 C 86 24 70 50 70 76 C 70 100 88 112 92 130 L148 130 C 152 112 170 100 170 76 C 170 50 154 24 120 24 Z" fill={VOLT} stroke={NAVY} strokeWidth={3.5} />
        <Face x={120} y={80} />
        <rect x={92} y={130} width={56} height={14} rx={4} fill={ROYAL} stroke={NAVY} strokeWidth={3} />
        <rect x={96} y={144} width={48} height={14} rx={4} fill={BRIGHT} stroke={NAVY} strokeWidth={3} />
        <rect x={106} y={158} width={28} height={12} rx={6} fill={NAVY} />
      </g>
    </svg>
  );
}

/** The bolt from the logo, as a character. */
export function BoltMascot({ size = 200, className }: P) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={(size * 220) / 200} className={className} aria-hidden="true">
      <Shadow cx={100} cy={206} rx={52} />
      <g className="bob">
        <path d="M122 10 L52 118 H96 L72 196 L156 80 H110 L140 10 Z" fill={VOLT} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
        <Face x={106} y={84} s={1.05} happy={false} />
        <path d="M58 116 q-24 4 -34 -16" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M150 84 q22 -2 30 -24" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Hero scene: a Sussex house with solar, a battery and a charger, under a happy sun. */
export function HomeScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 460" className={className} role="img" aria-label="A home with solar panels, a battery and an electric van on charge">
      <ellipse cx={290} cy={430} rx={250} ry={26} fill={NAVY} opacity={0.18} />
      {/* clouds */}
      <g className="drift" fill={WHITE} opacity={0.9}>
        <ellipse cx={90} cy={92} rx={44} ry={18} /><ellipse cx={118} cy={80} rx={30} ry={20} />
        <ellipse cx={470} cy={150} rx={38} ry={15} /><ellipse cx={494} cy={140} rx={24} ry={16} />
      </g>
      {/* sun */}
      <g className="rays" style={{ transformOrigin: "430px 78px" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={426} y={8} width={8} height={22} rx={4} fill={VOLT} stroke={NAVY} strokeWidth={2.4} transform={`rotate(${i * 30} 430 78)`} />
        ))}
      </g>
      <circle cx={430} cy={78} r={42} fill={VOLT} stroke={NAVY} strokeWidth={3.5} />
      <Face x={430} y={80} s={1.2} />
      {/* house */}
      <rect x={120} y={226} width={290} height={196} rx={10} fill={WHITE} stroke={NAVY} strokeWidth={4} />
      <path d="M96 236 L265 118 L434 236 Z" fill={ROYAL} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
      {/* panels on roof */}
      <g>
        <path d="M200 196 L262 152 L330 196 L268 232 Z" fill={BRIGHT} stroke={NAVY} strokeWidth={3} strokeLinejoin="round" />
        <path d="M231 174 L299 214 M216 214 L282 166 M246 223 L310 176" stroke={SKY} strokeWidth={2.4} />
      </g>
      <rect x={330} y={130} width={30} height={58} fill={WHITE} stroke={NAVY} strokeWidth={3.5} />
      {/* sunbeam: arcs over the chimney and lands on the panels */}
      <path className="beam" d="M394 106 C 356 92 318 118 290 178" stroke={VOLT} strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" fill="none" />
      <circle className="zap-hit" cx={289} cy={180} r={7} fill={VOLT} stroke={NAVY} strokeWidth={2} />
      {/* door & windows */}
      <rect x={236} y={318} width={58} height={104} rx={29} fill={ROYAL} stroke={NAVY} strokeWidth={3.5} />
      <circle cx={280} cy={372} r={4} fill={VOLT} />
      {[[148, 270], [326, 270]].map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width={58} height={52} rx={8} fill={SKY} stroke={NAVY} strokeWidth={3.5} />
          <path d={`M${x + 29} ${y} V${y + 52} M${x} ${y + 26} H${x + 58}`} stroke={NAVY} strokeWidth={3} />
        </g>
      ))}
      {/* marching energy: panels to battery */}
      <path className="beam" d="M316 200 C 392 212 460 244 470 296" stroke={VOLT} strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" fill="none" />
      {/* battery buddy beside house */}
      <g className="bob" style={{ animationDelay: ".4s" }}>
        <rect x={438} y={306} width={64} height={112} rx={16} fill={BRIGHT} stroke={NAVY} strokeWidth={3.5} />
        <rect x={448} y={318} width={44} height={88} rx={10} fill={SKY} />
        <rect className="fill-up" x={448} y={350} width={44} height={56} rx={6} fill={VOLT} />
        <rect x={448} y={318} width={44} height={88} rx={10} fill="none" stroke={NAVY} strokeWidth={2.8} />
        <Face x={470} y={340} s={0.7} />
        <rect x={458} y={298} width={24} height={10} rx={4} fill={ROYAL} stroke={NAVY} strokeWidth={2.8} />
      </g>
      {/* marching energy: battery to the charger */}
      <path className="beam" d="M470 420 C 470 444 450 448 424 448 L 178 448 C 156 448 149 430 149 392" stroke={VOLT} strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" fill="none" />
      {/* charger on the wall */}
      <rect x={132} y={340} width={34} height={50} rx={10} fill={ROYAL} stroke={NAVY} strokeWidth={3} />
      <circle cx={149} cy={358} r={7} fill={VOLT} stroke={NAVY} strokeWidth={2.4} />
      <path d="M149 390 C 146 414 120 404 112 380" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path className="beam" d="M149 390 C 146 414 120 404 112 380" stroke={VOLT} strokeWidth={2.4} strokeDasharray="4 14" fill="none" strokeLinecap="round" />
      {/* Wavelength electric van, plugged in */}
      <g transform="translate(6 330) scale(0.72)">
        <defs>
          <clipPath id="van-body"><path d="M8 100 V34 C8 23 15 17 26 17 H108 C121 17 129 24 135 37 L147 60 C150 66 152 71 152 77 V100 C152 103 149 105 146 105 H14 C10 105 8 103 8 100 Z" /></clipPath>
        </defs>
        <g className="bob" style={{ animationDuration: "4s" }}>
          <path d="M8 100 V34 C8 23 15 17 26 17 H108 C121 17 129 24 135 37 L147 60 C150 66 152 71 152 77 V100 C152 103 149 105 146 105 H14 C10 105 8 103 8 100 Z" fill={WHITE} />
          <g clipPath="url(#van-body)">
            <path d="M0 84 C30 66 52 96 84 80 S128 70 160 64 V110 H0 Z" fill={BRIGHT} />
            <path d="M0 92 C30 78 54 104 86 90 S130 82 160 78 V110 H0 Z" fill={ROYAL} />
          </g>
          <path d="M8 100 V34 C8 23 15 17 26 17 H108 C121 17 129 24 135 37 L147 60 C150 66 152 71 152 77 V100 C152 103 149 105 146 105 H14 C10 105 8 103 8 100 Z" fill="none" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
          <path d="M111 25 C119 25 124 30 128 38 L137 58 H111 Z" fill={SKY} stroke={NAVY} strokeWidth={3} strokeLinejoin="round" />
          <rect x={72} y={25} width={31} height={27} rx={5} fill={SKY} stroke={NAVY} strokeWidth={3} />
          <path d="M107 22 V100 M66 22 V100" stroke={NAVY} strokeWidth={2.4} />
          <circle cx={118} cy={45} r={2.4} fill={NAVY} /><circle cx={127} cy={45} r={2.4} fill={NAVY} />
          <path d="M118 50 q4.5 4 9 0" stroke={NAVY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <path d="M38 28 L28 45 H36 L32 60 L46 39 H37 L42 28 Z" fill={VOLT} stroke={NAVY} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={16} y={74} fontFamily="'Archivo Black', Archivo, sans-serif" fontSize={9.5} fill={NAVY} letterSpacing={0.4}>WAVELENGTH</text>
          <ellipse cx={148} cy={72} rx={3.6} ry={5.5} fill={VOLT} stroke={NAVY} strokeWidth={2} />
          <rect x={8} y={54} width={6} height={12} rx={2.5} fill="#FF7A7A" stroke={NAVY} strokeWidth={1.8} />
          <rect x={134} y={63} width={9} height={8} rx={2} fill={VOLT} stroke={NAVY} strokeWidth={2} />
          <rect x={138} y={84} width={14} height={7} rx={1.5} fill={WHITE} stroke={NAVY} strokeWidth={1.6} />
          <rect x={138} y={84} width={3} height={7} fill="#2FB36D" />
        </g>
        {[40, 122].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={104} r={17} fill={NAVY} />
            <circle cx={cx} cy={104} r={8} fill={MIST} />
            <path d={`M${cx - 8} 104 H${cx + 8} M${cx} 96 V112`} stroke={NAVY} strokeWidth={2} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export const CHARACTER_FOR: Record<string, (p: P) => React.JSX.Element> = {
  solar: SunPanel,
  battery: BatteryBuddy,
  ev: ChargerBuddy,
  heatpump: HeatPumpBuddy,
  bulb: BulbBuddy,
};
