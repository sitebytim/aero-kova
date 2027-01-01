export function Emblem({ size = 180 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="KovΛ established emblem: champagne ring, diagonal orbit, square centre gem, two diamonds, two pearls" style={{ flex: "none", display: "block" }}>
      <defs>
        <linearGradient id="kova-champagne" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8d5b5" />
          <stop offset="55%" stopColor="#c9a87c" />
          <stop offset="100%" stopColor="#a8845c" />
        </linearGradient>
        <linearGradient id="kova-gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eef6fb" />
          <stop offset="55%" stopColor="#c3d9e8" />
          <stop offset="100%" stopColor="#9db9cf" />
        </linearGradient>
        <radialGradient id="kova-pearl" cx=".35" cy=".3" r=".9">
          <stop offset="0%" stopColor="#f7ead6" />
          <stop offset="100%" stopColor="#c9a87c" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="56" fill="none" stroke="url(#kova-champagne)" strokeWidth="9" />
      <ellipse cx="100" cy="100" rx="86" ry="30" fill="none" stroke="url(#kova-champagne)" strokeWidth="2.4" transform="rotate(-24 100 100)" />
      <rect x="84" y="84" width="32" height="32" fill="url(#kova-gem)" />
      <circle cx="100" cy="100" r="10" fill="#f4fafd" opacity="0.85" />
      <polygon points="52,30 62,42 52,54 42,42" fill="url(#kova-gem)" />
      <polygon points="150,146 160,158 150,170 140,158" fill="url(#kova-gem)" />
      <circle cx="156" cy="42" r="8" fill="url(#kova-pearl)" />
      <circle cx="44" cy="158" r="8" fill="url(#kova-pearl)" />
    </svg>
  );
}
