export function Emblem({ size = 180 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Aero and Kova ring and gem emblem">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d27a" />
          <stop offset="55%" stopColor="#c9962e" />
          <stop offset="100%" stopColor="#8a6414" />
        </linearGradient>
        <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dff6ff" />
          <stop offset="55%" stopColor="#7fd4f7" />
          <stop offset="100%" stopColor="#2b7fb8" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="104" r="58" fill="none" stroke="url(#gold)" strokeWidth="10" />
      <ellipse cx="100" cy="100" rx="88" ry="34" fill="none" stroke="url(#gold)" strokeWidth="2.5" transform="rotate(-18 100 100)" opacity="0.85" />
      <polygon points="100,18 124,52 100,86 76,52" fill="url(#gem)" opacity="0.95" />
      <polygon points="100,30 114,52 100,74 86,52" fill="#ffffff" opacity="0.35" />
      <circle cx="100" cy="52" r="9" fill="#eaf9ff" opacity="0.9" />
      <polygon points="176,72 186,86 176,100 166,86" fill="url(#gem)" />
      <polygon points="28,126 36,137 28,148 20,137" fill="url(#gem)" opacity="0.9" />
      <circle cx="158" cy="140" r="4" fill="url(#gold)" />
      <circle cx="44" cy="58" r="4" fill="url(#gold)" />
    </svg>
  );
}
