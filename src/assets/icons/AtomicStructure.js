export default function AtomicStructureIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Nucleus */}
      <circle cx="12" cy="12" r="1.8" />

      {/* Orbit 1 */}
      <ellipse cx="12" cy="12" rx="8" ry="3.2" />

      {/* Orbit 2 */}
      <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)" />

      {/* Orbit 3 */}
      <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(-60 12 12)" />

      {/* Electrons */}
      <circle cx="20" cy="12" r="1" />
      <circle cx="8.2" cy="5.2" r="1" />
      <circle cx="8.2" cy="18.8" r="1" />
    </svg>
  );
}
