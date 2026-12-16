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
 * interlock (grid-flow-dense, zero dead cells). Surface = the family plate
 * (.gs-plate: night-2, chamfered corners, hairline); media scales on group
 * hover; metric figures in Chakra Petch 700, blue temper.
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
        "gs-plate bench-plate group overflow-hidden",
        spanClasses[variant],
        className
      )}
    >
      {variant === "image" && image ? (
        <div className="relative min-h-56 overflow-hidden md:min-h-0 md:flex-1">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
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
          <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-text-tertiary">
            {overline}
          </p>
        ) : null}
        {title ? (
          <h3 className="text-[1.12rem] font-semibold leading-[1.3] text-text-primary md:text-[1.3rem]">{title}</h3>
        ) : null}
        {description ? (
          <p className="max-w-[38em] text-base leading-[1.7] text-text-secondary">{description}</p>
        ) : null}

        {variant === "metric" && figure ? (
          <div className="mt-auto">
            <p className="font-display text-[2.2rem] font-bold leading-none text-accent-primary">
              {figure}
            </p>
            {caption ? (
              <p className="mt-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em] text-text-tertiary">
                {caption}
              </p>
            ) : null}
          </div>
        ) : null}

        {meta ? (
          <p className="mt-auto pt-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em] text-text-tertiary">
            {meta}
          </p>
        ) : null}
      </div>
    </article>
  );
}
