export default function HistoryIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      {/* Clock Circle */}
      <circle cx="12" cy="12" r="9" />

      {/* Clock Hands */}
      <line x1="12" y1="12" x2="12" y2="7" />
      <line x1="12" y1="12" x2="16" y2="14" />

      {/* History Arrow */}
      <path d="M7 4H3v4" />
      <path d="M3 8a10 10 0 1 1-1 4" />
    </svg>
  );
}
