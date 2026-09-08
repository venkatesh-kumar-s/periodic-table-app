const OverviewIcon = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="1.7"
      className={className}
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />

      <line x1="7" y1="8" x2="11" y2="8" />
      <line x1="7" y1="12" x2="11" y2="12" />
      <line x1="7" y1="16" x2="11" y2="16" />

      <circle cx="16" cy="8" r="1" />
      <circle cx="16" cy="12" r="1" />
      <circle cx="16" cy="16" r="1" />
    </svg>
  );
};

export default OverviewIcon;
