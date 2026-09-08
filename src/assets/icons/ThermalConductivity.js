// Thermal Conductivity Icon
// Light blue outer body + red heat inside

export const ThermalConductivityIcon = ({ size = 42 }) => (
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
    {/* OUTER THERMOMETER */}
    <path
      d="
        M32 14
        C29.6 14 28 15.6 28 18
        V38
        C24.5 40.2 22.5 43.7 22.5 47.5
        C22.5 53 27 57.5 32 57.5
        C37 57.5 41.5 53 41.5 47.5
        C41.5 43.7 39.5 40.2 36 38
        V18
        C36 15.6 34.4 14 32 14
      "
      stroke="#8BC4D4"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* INNER RED HEAT */}
    <path
      d="M32 24V43"
      stroke="#FF684D"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* HEAT BULB */}
    <circle cx="32" cy="47.5" r="5" fill="#FF684D" />

    {/* OUTER WAVES */}
    <path
      d="
        M45 22
        C48 25 48 29 45 32
      "
      stroke="#8BC4D4"
      strokeWidth="2.3"
      strokeLinecap="round"
      opacity="0.95"
    />

    <path
      d="
        M51 18
        C56 24 56 30 51 36
      "
      stroke="#8BC4D4"
      strokeWidth="2.3"
      strokeLinecap="round"
      opacity="0.72"
    />
  </svg>
);
