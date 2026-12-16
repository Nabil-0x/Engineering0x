import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Tag, type TagProps } from "./tag";

export interface PostTag {
  label: string;
  variant?: TagProps["variant"];
  status?: TagProps["status"];
}

export interface Post {
  category: string;
  date: string;
  dateTime: string;
  title: string;
  excerpt: string;
  tags: PostTag[];
  href?: string;
  /** Status for the bench log, from a fact already on the page; heat via heatOf(). Omit when unknown. */
  status?: string;
  /** Short note for the bench log line. */
  logNote?: string;
}

export interface PostCardProps {
  post: Post;
  featured?: boolean;
  className?: string;
}

/**
 * PostCard — DESIGN.md §5.6. A family plate with overline row (category, mono
 * date), H3 title, excerpt, tags as stamps (status tags as heat pills) and a
 * stretched "Read" link whose arrow slides on group hover.
 */
export function PostCard({ post, featured = false, className }: PostCardProps) {
  return (
    <article
      className={cn(
        "gs-plate gs-plate--hover bench-plate group gap-4 p-6",
        featured && "md:col-span-2",
        className
      )}
    >
      <p className="flex items-center justify-between gap-4 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-text-tertiary">
        <span className="text-accent-primary">{post.category}</span>
        <time dateTime={post.dateTime} className="tracking-[0.08em]">
          {post.date}
        </time>
      </p>

      <h3
        className={cn(
          "font-semibold leading-[1.3] text-text-primary transition-colors duration-200 group-hover:text-accent-hover",
          featured ? "text-[1.12rem] md:text-[1.5rem]" : "text-[1.12rem] md:text-[1.25rem]"
        )}
      >
        {post.title}
      </h3>

      <p className="max-w-[44em] text-base leading-[1.7] text-text-secondary">{post.excerpt}</p>

      <div className="flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <Tag key={tag.label} label={tag.label} variant={tag.variant} status={tag.status} heat />
        ))}
      </div>

      <p className="mt-auto">
        <a
          href={post.href ?? "#"}
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-text-primary transition-colors duration-200 after:absolute after:inset-0 hover:text-accent-primary focus-visible:outline-none focus-visible:after:shadow-[inset_0_0_0_2px_var(--gs-accent)]"
        >
          Read
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
      </p>
    </article>
  );
}
