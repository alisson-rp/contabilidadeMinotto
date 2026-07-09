export function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 8.5h2V5.3c-.35-.05-1.54-.15-2.94-.15-2.91 0-4.9 1.78-4.9 5.04v2.66H6.4v3.6h2.86V21h3.62v-6.55h2.75l.44-3.6h-3.19V10.5c0-1.04.28-1.75 1.62-1.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.15" cy="6.85" r="1.1" fill="currentColor" />
    </svg>
  );
}
