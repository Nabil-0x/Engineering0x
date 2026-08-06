import { cn } from "@/lib/utils";

const dotColors = {
  tech: "bg-accent-primary",
  ai: "bg-accent-ink",
  neutral: "bg-text-tertiary",
} as const;

const statusColors = {
  success: "bg-status-success",
  warning: "bg-status-warning",
  error: "bg-status-error",
} as const;

export interface TagProps {
  label: string;
  variant?: "tech" | "ai" | "status" | "neutral";
  status?: keyof typeof statusColors;
  className?: string;
}

/**
 * Tag — DESIGN.md §5.5. Mono pill with a decorative dot; label carries the
 * information in text-tertiary. Violet (accent-ink) lives only on the ai
 * variant.
 */
export function Tag({ label, variant = "tech", status, className }: TagProps) {
  const dot =
    variant === "status" ? statusColors[status ?? "success"] : dotColors[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[6px] px-2 py-1 font-mono text-xs text-text-tertiary transition-colors duration-150 hover:bg-surface-veil",
        className
      )}
    >
      <span aria-hidden className={cn("size-[6px] rounded-full", dot)} />
      {label}
    </span>
  );
}
