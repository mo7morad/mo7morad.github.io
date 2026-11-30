interface TechBadgeProps {
  label: string;
  size?: "sm" | "md";
}

export function TechBadge({ label, size = "sm" }: TechBadgeProps) {
  const sizeClass = size === "md" ? "px-3 py-1 text-xs" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center rounded-md border border-borderSubtle bg-elevatedSoft font-mono text-inkSecondary ${sizeClass}`}
    >
      {label}
    </span>
  );
}
