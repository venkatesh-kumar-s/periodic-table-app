// Natural Abundance Icon
// Premium earth/mineral inspired icon
// Elegant futuristic scientific dashboard style

export const NaturalAbundanceIcon = ({ size = 42 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      shapeRendering: "geometricPrecision",
    }}
  >
    <defs>
      <linearGradient
        id="abundanceLine"
        x1="10"
        y1="12"
        x2="54"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#9ED0FF" />

        <stop offset="100%" stopColor="#5C87C8" />
      </linearGradient>

      <linearGradient id="abundanceFill" x1="18" y1="18" x2="48" y2="52">
        <stop offset="0%" stopColor="#D9EEFF" />

        <stop offset="100%" stopColor="#88AEDC" />
      </linearGradient>
    </defs>

    {/* MAIN MOUNTAIN */}
    <path
      d="
        M10 48
        L26 22
        L38 38
        L46 28
        L54 48
        Z
      "
      fill="url(#abundanceFill)"
    />

    {/* LEFT FACET */}
    <path
      d="
        M10 48
        L26 22
        L32 48
        Z
      "
      fill="#7FA5D3"
      opacity="0.72"
    />

    {/* RIGHT FACET */}
    <path
      d="
        M38 38
        L46 28
        L54 48
        Z
      "
      fill="#5F84BE"
      opacity="0.9"
    />

    {/* TERRAIN LINE */}
    <path
      d="
        M8 48
        H56
      "
      stroke="url(#abundanceLine)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* TOP HIGHLIGHT */}
    <path
      d="
        M23 28
        L26 22
        L29 28
      "
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.9"
    />

    {/* SMALL MINERAL NODE */}
    <circle cx="42" cy="34" r="2.5" fill="#EAF6FF" opacity="0.92" />

    {/* PREMIUM DETAIL */}
    <path
      d="
        M42 31
        L43.5 34
        L42 37
        L40.5 34
        Z
      "
      fill="#7FA7D6"
    />
  </svg>
);
