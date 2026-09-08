// Premium Curved Electronegativity Icon
// Smooth rounded futuristic balance icon

export const ElectronegativityIcon = ({ size = 42 }) => (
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
        id="electroGradient"
        x1="10"
        y1="10"
        x2="54"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#E6D8FF" />

        <stop offset="100%" stopColor="#8C63F7" />
      </linearGradient>

      <linearGradient id="leftPan" x1="10" y1="28" x2="28" y2="42">
        <stop offset="0%" stopColor="#B88DFF" />

        <stop offset="100%" stopColor="#6D45D8" />
      </linearGradient>

      <linearGradient id="rightPan" x1="36" y1="28" x2="54" y2="42">
        <stop offset="0%" stopColor="#9C73FF" />

        <stop offset="100%" stopColor="#5A37C2" />
      </linearGradient>
    </defs>

    {/* TOP BAR */}
    <rect
      x="16"
      y="16"
      width="32"
      height="4.5"
      rx="2.2"
      fill="url(#electroGradient)"
    />

    {/* CENTER STEM */}
    <rect
      x="30"
      y="18"
      width="4"
      height="28"
      rx="2"
      fill="url(#electroGradient)"
    />

    {/* LEFT HANGER */}
    <path
      d="M20 20C18 24 16 27 14 31"
      stroke="#CDB2FF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* RIGHT HANGER */}
    <path
      d="M44 20C46 24 48 27 50 31"
      stroke="#CDB2FF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* LEFT PAN */}
    <path
      d="
        M10 31
        Q19 42 28 31
        Z
      "
      fill="url(#leftPan)"
    />

    {/* RIGHT PAN */}
    <path
      d="
        M36 31
        Q45 42 54 31
        Z
      "
      fill="url(#rightPan)"
    />

    {/* TOP PAN EDGE */}
    <path
      d="M10 31H28"
      stroke="#FFFFFF"
      strokeOpacity="0.18"
      strokeWidth="1"
      strokeLinecap="round"
    />

    <path
      d="M36 31H54"
      stroke="#FFFFFF"
      strokeOpacity="0.14"
      strokeWidth="1"
      strokeLinecap="round"
    />

    {/* BASE */}
    <rect
      x="22"
      y="48"
      width="20"
      height="4.5"
      rx="2.2"
      fill="url(#electroGradient)"
    />

    {/* CENTER NODE */}
    <circle cx="32" cy="18" r="2.2" fill="#FFFFFF" opacity="0.95" />

    {/* CENTER SPARK */}
    <path
      d="
        M32 26
        L34 30
        L38 32
        L34 34
        L32 38
        L30 34
        L26 32
        L30 30
        Z
      "
      fill="#FFFFFF"
      opacity="0.92"
    />
  </svg>
);
