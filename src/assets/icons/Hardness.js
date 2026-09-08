// Ultra Premium Hardness Icon
// Sharp crystalline geometry without neon/glow
// Enterprise-grade scientific dashboard icon

export const HardnessIcon = ({ size = 42 }) => (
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
        id="diamondTop"
        x1="16"
        y1="14"
        x2="48"
        y2="34"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#E9D8FF" />
        <stop offset="100%" stopColor="#C39BFF" />
      </linearGradient>

      <linearGradient
        id="diamondLeft"
        x1="10"
        y1="22"
        x2="32"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#9A72FF" />
        <stop offset="100%" stopColor="#6E46D9" />
      </linearGradient>

      <linearGradient
        id="diamondRight"
        x1="32"
        y1="22"
        x2="54"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#8C62F2" />
        <stop offset="100%" stopColor="#5D38C7" />
      </linearGradient>

      <linearGradient id="diamondCenter" x1="24" y1="26" x2="40" y2="54">
        <stop offset="0%" stopColor="#CDB2FF" />
        <stop offset="100%" stopColor="#8D63F7" />
      </linearGradient>
    </defs>

    {/* TOP CRYSTAL */}
    <path
      d="
        M18 16
        H46
        L54 27
        H10
        Z
      "
      fill="url(#diamondTop)"
    />

    {/* LEFT FACET */}
    <path
      d="
        M10 27
        L32 54
        L24 27
        Z
      "
      fill="url(#diamondLeft)"
    />

    {/* CENTER FACET */}
    <path
      d="
        M24 27
        H40
        L32 54
        Z
      "
      fill="url(#diamondCenter)"
    />

    {/* RIGHT FACET */}
    <path
      d="
        M40 27
        L32 54
        L54 27
        Z
      "
      fill="url(#diamondRight)"
    />

    {/* SHARP FACET LINES */}
    <path
      d="M18 16L32 54"
      stroke="#F3E8FF"
      strokeOpacity="0.35"
      strokeWidth="1"
    />

    <path
      d="M46 16L32 54"
      stroke="#F3E8FF"
      strokeOpacity="0.28"
      strokeWidth="1"
    />

    <path d="M24 27H40" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />

    {/* PREMIUM CENTER CUT */}
    <path
      d="
        M32 30
        L34 34
        L38 36
        L34 38
        L32 42
        L30 38
        L26 36
        L30 34
        Z
      "
      fill="#FFFFFF"
      opacity="0.92"
    />
  </svg>
);
