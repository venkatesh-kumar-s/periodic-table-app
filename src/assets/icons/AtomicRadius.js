// Atomic Radius Icon
// Premium orbital-inspired icon matching your scientific dashboard style

export const AtomicRadiusIcon = ({ size = 42 }) => (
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
        id="radiusLine"
        x1="10"
        y1="10"
        x2="54"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#BFE9FF" />

        <stop offset="100%" stopColor="#74B6D6" />
      </linearGradient>

      <linearGradient id="radiusCore" x1="24" y1="24" x2="40" y2="40">
        <stop offset="0%" stopColor="#F3FBFF" />

        <stop offset="100%" stopColor="#B7DFF4" />
      </linearGradient>
    </defs>

    {/* OUTER ORBIT */}
    <circle
      cx="32"
      cy="32"
      r="20"
      stroke="url(#radiusLine)"
      strokeWidth="2.4"
      opacity="0.95"
    />

    {/* INNER ORBIT */}
    <circle
      cx="32"
      cy="32"
      r="12"
      stroke="url(#radiusLine)"
      strokeWidth="1.8"
      opacity="0.55"
    />

    {/* RADIUS INDICATOR */}
    <path
      d="M32 32L48 20"
      stroke="url(#radiusLine)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* MEASUREMENT NODE */}
    <circle cx="48" cy="20" r="3.2" fill="#DDF4FF" />

    {/* CENTER NUCLEUS */}
    <circle cx="32" cy="32" r="6" fill="url(#radiusCore)" />

    {/* INNER DETAIL */}
    <path
      d="
        M32 27
        L34.5 32
        L32 37
        L29.5 32
        Z
      "
      fill="#7EB7D5"
    />

    {/* ORBIT HIGHLIGHT */}
    <path
      d="
        M18 22
        C21 17 26 14 32 14
      "
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);
