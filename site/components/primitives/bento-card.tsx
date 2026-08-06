import Image from "next/image";

import { cn } from "@/lib/utils";

const spanClasses = {
  image: "md:col-span-2 md:row-span-2",
  typography: "md:col-span-2",
  metric: "",
} as const;

export interface BentoImage {
  src: string;
  alt: string;
}

export interface BentoCardProps {
  variant: "image" | "typography" | "metric";
  className?: string;
  overline?: string;
  title?: string;
  description?: string;
  /** metric-led: large mono figure. */
  figure?: string;
  /** metric-led: caption under the figure. */
  caption?: string;
  /** image-led: inline media slot. */
  image?: BentoImage;
  /** footer meta row. */
  meta?: string;
}

/**
 * BentoCard — DESIGN.md §5.4. Grid cell with three variants whose spans
 * interlock (grid-flow-dense, zero dead cells). Surface = secondary + veil
 * layer, borders-only depth, media scales on group hover.
 */
export function BentoCard({
  variant,
  className,
  overline,
  title,
  description,
  figure,
  caption,
  image,
  meta,
}: BentoCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border-default bg-surface-secondary transition-colors duration-300 hover:border-white/50",
        spanClasses[variant],
        className
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-surface-veil" />

      {variant === "image" && image ? (
        <div className="relative min-h-56 overflow-hidden md:min-h-0 md:flex-1">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover grayscale contrast-125 opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      ) : null}

      <div
        className={cn(
          "relative flex flex-col gap-3 p-6",
          variant !== "image" && "flex-1"
        )}
      >
        {overline ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
            {overline}
          </p>
        ) : null}
        {title ? (
          <h3 className="text-2xl font-medium leading-[1.2] text-text-primary">{title}</h3>
        ) : null}
        {description ? (
          <p className="text-base leading-normal text-text-secondary">{description}</p>
        ) : null}

        {variant === "metric" && figure ? (
          <div className="mt-auto">
            <p className="font-mono text-4xl font-medium text-text-primary">{figure}</p>
            {caption ? <p className="mt-1 text-sm text-text-tertiary">{caption}</p> : null}
          </div>
        ) : null}

        {meta ? (
          <p className="mt-auto font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
            {meta}
          </p>
        ) : null}
      </div>
    </article>
  );
}
