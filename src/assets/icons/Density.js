// Premium Filled Density Icon
// Futuristic 3D cube representing mass density

export const DensityIcon = ({ size = 42 }) => (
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
        id="densityFill"
        x1="10"
        y1="8"
        x2="54"
        y2="56"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#8BE0FF" />

        <stop offset="100%" stopColor="#4D8DFF" />
      </linearGradient>

      <filter id="densityGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur" />

        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* TOP FACE */}
    <path
      d="
        M32 10
        L50 20
        L32 30
        L14 20
        Z
      "
      fill="url(#densityFill)"
      opacity="0.95"
      filter="url(#densityGlow)"
    />

    {/* LEFT FACE */}
    <path
      d="
        M14 20
        L32 30
        L32 52
        L14 42
        Z
      "
      fill="url(#densityFill)"
      opacity="0.72"
    />

    {/* RIGHT FACE */}
    <path
      d="
        M50 20
        L32 30
        L32 52
        L50 42
        Z
      "
      fill="url(#densityFill)"
      opacity="0.88"
    />

    {/* INNER CORE */}
    <circle cx="32" cy="31" r="4" fill="#DDF6FF" opacity="0.95" />

    {/* DENSITY PARTICLES */}
    <circle cx="24" cy="38" r="2" fill="#DDF6FF" opacity="0.9" />

    <circle cx="40" cy="40" r="2" fill="#DDF6FF" opacity="0.85" />

    <circle cx="31" cy="45" r="2" fill="#DDF6FF" opacity="0.8" />
  </svg>
);
