export default function TriviaIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
    >
      {/* Outer circle */}
      <circle cx="12" cy="12" r="9" />

      {/* Question mark */}
      <path d="M9.5 9a2.5 2.5 0 115 0c0 1.5-1.3 2.2-2.1 2.8-.7.5-.9.9-.9 1.7" />

      {/* Dot */}
      <circle cx="12" cy="17" r="1" />

      {/* Spark accents */}
      <path d="M5 5l1 1" />
      <path d="M19 5l-1 1" />
    </svg>
  );
}
