import { heatOf } from "@/lib/heat";
import { cn } from "@/lib/utils";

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
  /** status variant only: draw it as a family heat pill (post status tags). */
  heat?: boolean;
}

/**
 * Tag — DESIGN.md §5.5, in the family kit's shapes:
 * - tech / ai / neutral: a wide stamp chip (.gs-stamp--wide), the family's tag mark.
 * - status with `heat`: a .gs-pill whose heat comes from heatOf(label)
 *   ("published", "DOI" -> forged).
 * - status without `heat` (the hero's availability badge): mono label with a
 *   status dot; it is a state of the person, not of a piece of work.
 */
export function Tag({ label, variant = "tech", status, className, heat = false }: TagProps) {
  if (variant === "status" && heat) {
    return <span className={cn("gs-pill", `is-${heatOf(label)}`, className)}>{label}</span>;
  }

  if (variant === "status") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 px-2 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em] text-text-secondary",
          className
        )}
      >
        <span aria-hidden className={cn("size-[6px] rounded-full", statusColors[status ?? "success"])} />
        {label}
      </span>
    );
  }

  return <span className={cn("gs-stamp gs-stamp--wide bench-tag", className)}>{label}</span>;
}
