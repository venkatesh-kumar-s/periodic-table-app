// Ultra Premium Crystal Structure Icon
// Modern atomic lattice inspired design
// Cleaner, more futuristic, more luxurious

export const CrystalStructureIcon = ({ size = 42 }) => (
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
        id="goldLine"
        x1="12"
        y1="10"
        x2="52"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#F6E7BE" />

        <stop offset="100%" stopColor="#B99857" />
      </linearGradient>

      <linearGradient id="goldNode" x1="18" y1="16" x2="46" y2="48">
        <stop offset="0%" stopColor="#FFF5D6" />

        <stop offset="100%" stopColor="#D6B26A" />
      </linearGradient>
    </defs>

    {/* OUTER FRAME */}
    <path
      d="
        M32 10
        L50 21
        L50 43
        L32 54
        L14 43
        L14 21
        Z
      "
      stroke="url(#goldLine)"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    />

    {/* INNER CONNECTIONS */}
    <path
      d="M32 10V54"
      stroke="url(#goldLine)"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.9"
    />

    <path
      d="M14 21L32 32L50 21"
      stroke="url(#goldLine)"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.72"
    />

    <path
      d="M14 43L32 32L50 43"
      stroke="url(#goldLine)"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.72"
    />

    <path
      d="M14 21L50 43"
      stroke="url(#goldLine)"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.45"
    />

    <path
      d="M50 21L14 43"
      stroke="url(#goldLine)"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.45"
    />

    {/* OUTER NODES */}
    <circle cx="32" cy="10" r="3" fill="url(#goldNode)" />

    <circle cx="50" cy="21" r="3" fill="url(#goldNode)" />

    <circle cx="50" cy="43" r="3" fill="url(#goldNode)" />

    <circle cx="32" cy="54" r="3" fill="url(#goldNode)" />

    <circle cx="14" cy="43" r="3" fill="url(#goldNode)" />

    <circle cx="14" cy="21" r="3" fill="url(#goldNode)" />

    {/* CENTER CORE */}
    <circle cx="32" cy="32" r="5" fill="#FFF8E3" />

    {/* INNER CORE DETAIL */}
    <path
      d="
        M32 27
        L35 32
        L32 37
        L29 32
        Z
      "
      fill="#C6A05B"
    />
  </svg>
);
