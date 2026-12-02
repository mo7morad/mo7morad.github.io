export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="32"
      height="32"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="7.25"
        fill="var(--bg-surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 22.5V9.5h2.35l5.15 8.15L21.15 9.5h2.35v13h-2.15v-8.9l-4.55 7.1h-1.6l-4.55-7.1v8.9H8.5z"
        fill="var(--text-primary)"
      />
      <circle cx="25.2" cy="21.4" r="1.9" fill="var(--accent)" />
    </svg>
  );
}
