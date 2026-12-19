/**
 * Flat spot illustrations for the four support-team roles, in the storefront's
 * colours. Drawn, not photographed: there are no photos of the team, and stock
 * or generated faces would pass for the real people.
 */
const B = "var(--brand)";
const D = "var(--brand-deep)";
const S = "var(--brand-soft)";
const A = "var(--accent)";
const AS = "var(--accent-soft)";
const W = "#fff";

const ART = {
  // Dumbbell, the EVHERFIT resistance band and a stopwatch on a mat.
  trainer: (
    <>
      <ellipse cx="120" cy="146" rx="92" ry="7" fill={B} opacity=".08" />
      <rect x="28" y="124" width="184" height="16" rx="8" fill={AS} />
      <rect x="44" y="104" width="56" height="7" rx="3.5" fill={D} />
      <rect x="38" y="90" width="13" height="34" rx="4" fill={B} />
      <rect x="93" y="90" width="13" height="34" rx="4" fill={B} />
      <path d="M131 92c10-40 40-50 52-28s-8 46-30 40" fill="none" stroke={A} strokeWidth="5" strokeLinecap="round" />
      <rect x="117" y="88" width="16" height="34" rx="8" fill={D} transform="rotate(-18 125 105)" />
      <rect x="147" y="96" width="16" height="34" rx="8" fill={D} transform="rotate(24 155 113)" />
      <circle cx="194" cy="40" r="22" fill={W} stroke={B} strokeWidth="4" />
      <rect x="189" y="11" width="10" height="7" rx="2" fill={B} />
      <path d="M194 40V27M194 40l8 6" stroke={A} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="44" cy="40" r="4" fill={A} />
      <circle cx="64" cy="24" r="2.5" fill={B} opacity=".4" />
    </>
  ),
  // A plate of greens, an apple and a ticked diet plan.
  nutrition: (
    <>
      <ellipse cx="104" cy="146" rx="70" ry="7" fill={B} opacity=".08" />
      <circle cx="104" cy="92" r="50" fill={W} />
      <circle cx="104" cy="92" r="38" fill={S} />
      <ellipse cx="90" cy="80" rx="18" ry="9" fill={B} transform="rotate(-30 90 80)" />
      <ellipse cx="112" cy="74" rx="16" ry="8" fill={D} transform="rotate(20 112 74)" />
      <ellipse cx="96" cy="104" rx="15" ry="8" fill={B} opacity=".7" transform="rotate(15 96 104)" />
      <circle cx="122" cy="100" r="8" fill={A} />
      <circle cx="114" cy="113" r="6" fill={A} opacity=".75" />
      <path d="M30 70c-10-14 2-30 14-22 12-8 24 8 14 22-5 8-11 12-14 10-3 2-9-2-14-10z" fill={A} />
      <path d="M44 48c0-8 4-12 10-14" stroke={D} strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="166" y="34" width="54" height="76" rx="8" fill={W} stroke={B} strokeWidth="3" />
      <rect x="181" y="28" width="24" height="10" rx="3" fill={B} />
      {[54, 72, 90].map((y) => (
        <g key={y}>
          <path d={`M175 ${y}l4 4 7-8`} stroke={A} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="192" y={y - 3} width="20" height="5" rx="2.5" fill={S} />
        </g>
      ))}
    </>
  ),
  // A daily check-in on the phone, and a seven-day streak.
  partner: (
    <>
      <ellipse cx="122" cy="148" rx="60" ry="6" fill={B} opacity=".08" />
      <rect x="82" y="10" width="80" height="136" rx="16" fill={D} />
      <rect x="89" y="22" width="66" height="112" rx="9" fill={W} />
      <rect x="96" y="32" width="40" height="13" rx="6.5" fill={S} />
      <rect x="108" y="51" width="40" height="13" rx="6.5" fill={A} />
      <rect x="96" y="70" width="46" height="13" rx="6.5" fill={S} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle key={i} cx={98 + i * 8} cy="112" r="3.2" fill={i < 6 ? B : AS} />
      ))}
      <rect x="96" y="120" width="30" height="4" rx="2" fill={S} />
      <circle cx="194" cy="46" r="22" fill={A} />
      <path d="M184 46l7 7 13-14" stroke={W} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="22" y="70" width="46" height="34" rx="10" fill={W} stroke={B} strokeWidth="3" />
      <path d="M34 104l-4 10 12-10" fill={W} stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <path d="M45 94c-9-6-12-10-12-14a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 4-3 8-12 14z" fill={A} />
    </>
  ),
  // A care manager on a headset, a heart in the reply, day one on the calendar.
  care: (
    <>
      <ellipse cx="120" cy="148" rx="70" ry="6" fill={B} opacity=".08" />
      <path d="M78 146c0-30 19-46 42-46s42 16 42 46z" fill={B} />
      <circle cx="120" cy="70" r="25" fill={S} />
      <path d="M92 72a28 28 0 0 1 56 0" fill="none" stroke={D} strokeWidth="5" strokeLinecap="round" />
      <rect x="86" y="64" width="11" height="20" rx="5" fill={D} />
      <rect x="143" y="64" width="11" height="20" rx="5" fill={D} />
      <path d="M148 84c0 10-8 16-18 16" fill="none" stroke={D} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="129" cy="100" r="4" fill={A} />
      <rect x="168" y="22" width="56" height="40" rx="12" fill={W} stroke={B} strokeWidth="3" />
      <path d="M182 62l-3 12 12-12" fill={W} stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <path d="M196 54c-10-7-13-11-13-15a6.5 6.5 0 0 1 13-2 6.5 6.5 0 0 1 13 2c0 4-3 8-13 15z" fill={A} />
      <rect x="18" y="26" width="48" height="50" rx="8" fill={W} stroke={B} strokeWidth="3" />
      <rect x="18" y="26" width="48" height="14" rx="7" fill={A} />
      <rect x="18" y="33" width="48" height="7" fill={A} />
      <text x="42" y="66" textAnchor="middle" fontSize="22" fontWeight="700" fill={D} fontFamily="var(--font-display)">
        1
      </text>
    </>
  ),
};

export type TeamArtName = keyof typeof ART;

export function TeamArt({ name, className }: { name: TeamArtName; className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
      {ART[name]}
    </svg>
  );
}

/** Line icons for the five rules (24×24, stroke = currentColor). */
const RULE_ICONS = {
  // plate with fork and knife
  fuel: (
    <>
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M2.5 4v5a1.5 1.5 0 0 0 3 0V4M4 9v11M21.5 4c-1.7 0-2.5 2-2.5 5h2.5v11" />
    </>
  ),
  // dumbbell
  strength: <path d="M3 9v6M6 6.5v11M18 6.5v11M21 9v6M6 12h12" />,
  // two footprints
  move: (
    <>
      <path d="M8 3c2 0 3 2.2 3 5s-1 4-3 4-3-1.2-3-4 1-5 3-5zM5.5 14.5h5l-.5 3a2 2 0 0 1-4 0z" />
      <path d="M16 7c2 0 3 2.2 3 5s-1 4-3 4-3-1.2-3-4 1-5 3-5zM13.5 18.5h5l-.5 1.5a2 2 0 0 1-4 0z" />
    </>
  ),
  // water drop
  hydrate: (
    <>
      <path d="M12 2.5S5.5 9.6 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.6 12 2.5 12 2.5z" />
      <path d="M9 15a3 3 0 0 0 3 3" />
    </>
  ),
  // crescent moon and star
  recover: (
    <>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      <path d="M17 3v4M15 5h4" />
    </>
  ),
};

export type RuleIconName = keyof typeof RULE_ICONS;

export function RuleIcon({ name, className }: { name: RuleIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {RULE_ICONS[name]}
    </svg>
  );
}
