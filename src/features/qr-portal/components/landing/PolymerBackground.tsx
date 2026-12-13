/**
 * Subtle engineering-inspired background pattern referencing polypropylene
 * molecular chains and hexagonal polymer lattice geometry.
 * Uses GPU-friendly opacity/transform only and respects prefers-reduced-motion.
 */
export function PolymerBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage: "radial-gradient(#DCE3EA 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Soft top-right corporate navy/blue ambient wash */}
      <div
        className="absolute -top-28 right-[-10%] h-[360px] w-[360px] rounded-full opacity-50 blur-3xl sm:h-[460px] sm:w-[460px]"
        style={{
          background: "radial-gradient(circle, rgba(22,75,120,0.09) 0%, rgba(234,242,249,0) 72%)",
        }}
      />

      {/* Soft bottom-left sustainable green ambient wash */}
      <div
        className="absolute -bottom-24 left-[-12%] h-[320px] w-[320px] rounded-full opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(58,157,120,0.08) 0%, rgba(233,245,239,0) 72%)",
        }}
      />

      {/* Connected polymer molecular lattice SVG */}
      <svg
        className="animate-polymer-float absolute top-6 right-0 h-[340px] w-[340px] text-[#6D91AD] opacity-[0.14] sm:top-10 sm:right-6 sm:h-[420px] sm:w-[420px]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Hexagonal polymer ring 1 */}
          <polygon points="210,48 258,76 258,132 210,160 162,132 162,76" />
          {/* Hexagonal polymer ring 2 */}
          <polygon points="258,132 306,160 306,216 258,244 210,216 210,160" />
          {/* Hexagonal polymer ring 3 */}
          <polygon points="162,132 210,160 210,216 162,244 114,216 114,160" />
          {/* Chain extensions */}
          <line x1="258" y1="76" x2="318" y2="42" />
          <line x1="306" y1="216" x2="364" y2="250" />
          <line x1="162" y1="244" x2="162" y2="306" />
          <line x1="114" y1="160" x2="58" y2="128" />
        </g>
        <g fill="currentColor" className="animate-polymer-pulse">
          <circle cx="210" cy="48" r="3.5" />
          <circle cx="258" cy="76" r="3.5" />
          <circle cx="258" cy="132" r="4" fill="#164B78" />
          <circle cx="210" cy="160" r="4.5" fill="#102B4C" />
          <circle cx="162" cy="132" r="3.5" />
          <circle cx="306" cy="160" r="3.5" />
          <circle cx="306" cy="216" r="3.5" />
          <circle cx="258" cy="244" r="4" fill="#3A9D78" />
          <circle cx="162" cy="244" r="3.5" />
          <circle cx="114" cy="216" r="3.5" />
          <circle cx="318" cy="42" r="3" />
          <circle cx="364" cy="250" r="3" />
          <circle cx="162" cy="306" r="3" fill="#3A9D78" />
        </g>
      </svg>
    </div>
  );
}
