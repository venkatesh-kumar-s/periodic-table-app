// Discovered By Icon
// Premium scientist/person discovery icon
// Futuristic dashboard style matching your icon family

export const DiscoveredByIcon = ({ size = 42 }) => (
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
        id="discoverLine"
        x1="12"
        y1="10"
        x2="52"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#DDE8F5" />

        <stop offset="100%" stopColor="#93A8C6" />
      </linearGradient>

      <linearGradient id="discoverFill" x1="20" y1="16" x2="44" y2="46">
        <stop offset="0%" stopColor="#F5FAFF" />

        <stop offset="100%" stopColor="#BCCCE0" />
      </linearGradient>
    </defs>

    {/* HEAD */}
    <circle cx="32" cy="22" r="9" fill="url(#discoverFill)" />

    {/* SHOULDERS / BODY */}
    <path
      d="
        M18 50
        C18 40 24 35 32 35
        C40 35 46 40 46 50
      "
      stroke="url(#discoverLine)"
      strokeWidth="2.8"
      strokeLinecap="round"
    />

    {/* INNER COLLAR DETAIL */}
    <path
      d="
        M28 40
        L32 45
        L36 40
      "
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.9"
    />

    {/* PREMIUM HEAD DETAIL */}
    <path
      d="
        M27 20
        C28 17 30 15.5 32 15.5
      "
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.75"
    />

    {/* SIDE DISCOVERY NODE */}
    <circle cx="48" cy="18" r="3" fill="#DDE8F5" opacity="0.95" />

    {/* CONNECTION */}
    <path
      d="M41 21L45 19"
      stroke="#A9BCD5"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);
