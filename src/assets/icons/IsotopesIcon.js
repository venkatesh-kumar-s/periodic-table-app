export default function IsotopesIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      {/* Central nucleus */}
      <circle cx="12" cy="12" r="2.2" />

      {/* Orbit ring */}
      <circle cx="12" cy="12" r="7" />

      {/* Isotope nodes */}
      <circle cx="12" cy="5" r="1.2" />
      <circle cx="18.2" cy="15.5" r="1.2" />
      <circle cx="5.8" cy="15.5" r="1.2" />

      {/* Connection lines */}
      <line x1="12" y1="7.2" x2="12" y2="9.5" />
      <line x1="16.5" y1="14.5" x2="14.2" y2="13.2" />
      <line x1="7.5" y1="14.5" x2="9.8" y2="13.2" />
    </svg>
  );
}
