export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 100"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18,84 L18,20 L54,62 L88,20 L88,84 C104,82 122,64 110,46 C100,32 82,38 90,52"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
