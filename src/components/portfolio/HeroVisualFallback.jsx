export default function HeroVisualFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[210px] sm:h-[320px] md:h-[460px] flex items-center justify-center select-none pointer-events-none"
    >
      {/* Subtle silver studio ambient */}
      <div
        className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(228,228,231,0.14) 0%, rgba(113,113,122,0.05) 45%, transparent 72%)',
        }}
      />

      {/* Architectural Latent Monolith SVG emblem */}
      <svg
        viewBox="0 0 320 320"
        className="relative w-[200px] h-[200px] sm:w-72 sm:h-72 md:w-96 md:h-96"
        fill="none"
      >
        <defs>
          <linearGradient id="monolith-silver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4F4F5" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#52525B" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer orbital hairline */}
        <circle
          cx="160"
          cy="160"
          r="132"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="140"
          ry="52"
          transform="rotate(-24 160 160)"
          stroke="rgba(228,228,231,0.16)"
          strokeWidth="0.75"
        />

        {/* Faceted icosahedron wireframe */}
        <polygon
          points="160,44 260,102 260,218 160,276 60,218 60,102"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="0.9"
        />
        <polygon
          points="160,44 232,144 160,276 88,144"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.75"
        />
        <line x1="60" y1="102" x2="260" y2="102" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" />
        <line x1="60" y1="218" x2="260" y2="218" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" />
        <line x1="160" y1="44" x2="160" y2="276" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" />

        {/* Silver core ring */}
        <circle
          cx="160"
          cy="160"
          r="54"
          stroke="url(#monolith-silver)"
          strokeWidth="1.5"
        />
        <circle
          cx="160"
          cy="160"
          r="34"
          stroke="rgba(244,244,245,0.28)"
          strokeWidth="0.9"
        />

        {/* Cardinal orbital nodes */}
        <circle cx="160" cy="44" r="2.5" fill="#E4E4E7" fillOpacity="0.75" />
        <circle cx="260" cy="218" r="2" fill="#A1A1AA" fillOpacity="0.65" />
        <circle cx="60" cy="218" r="2" fill="#A1A1AA" fillOpacity="0.65" />
      </svg>
    </div>
  );
}
