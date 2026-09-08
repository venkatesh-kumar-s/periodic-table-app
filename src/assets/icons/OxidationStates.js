// Sharp Premium Oxidation States Icon
// Minimal futuristic chemistry transition icon
// Cleaner + sharper than orbital design

export const OxidationStateIcon = ({ size = 42 }) => (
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
        id="oxGradient"
        x1="12"
        y1="12"
        x2="52"
        y2="52"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#E0F4FF" />

        <stop offset="100%" stopColor="#7FB7D4" />
      </linearGradient>

      <linearGradient id="oxCore" x1="24" y1="22" x2="40" y2="42">
        <stop offset="0%" stopColor="#F8FDFF" />

        <stop offset="100%" stopColor="#B9DCEC" />
      </linearGradient>
    </defs>

    {/* LEFT NODE */}
    <circle cx="20" cy="20" r="6" fill="url(#oxCore)" />

    {/* RIGHT NODE */}
    <circle cx="44" cy="44" r="6" fill="url(#oxCore)" />

    {/* TRANSFER PATH */}
    <path
      d="
        M25 25
        L39 39
      "
      stroke="url(#oxGradient)"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* SHARP ARROW */}
    <path
      d="
        M34 39
        H39
        V34
      "
      stroke="url(#oxGradient)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* POSITIVE CHARGE */}
    <path
      d="M18 20H22"
      stroke="#73AECF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    <path
      d="M20 18V22"
      stroke="#73AECF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* NEGATIVE CHARGE */}
    <path
      d="M42 44H46"
      stroke="#73AECF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* DETAIL LINE */}
    <path
      d="
        M28 20
        C34 18 40 22 44 28
      "
      stroke="#FFFFFF"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);
