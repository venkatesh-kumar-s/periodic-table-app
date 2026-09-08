export default function ApplicationsIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      {/* Center Hub */}
      <circle cx="12" cy="12" r="2.2" />

      {/* Top Node */}
      <circle cx="12" cy="5" r="1.5" />
      <line x1="12" y1="6.5" x2="12" y2="9" />

      {/* Left Node */}
      <circle cx="5" cy="12" r="1.5" />
      <line x1="6.5" y1="12" x2="9" y2="12" />

      {/* Right Node */}
      <circle cx="19" cy="12" r="1.5" />
      <line x1="15" y1="12" x2="17.5" y2="12" />

      {/* Bottom Node */}
      <circle cx="12" cy="19" r="1.5" />
      <line x1="12" y1="15" x2="12" y2="17.5" />
    </svg>
  );
}
