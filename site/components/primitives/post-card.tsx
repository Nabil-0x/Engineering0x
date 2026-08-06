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
}

export interface PostCardProps {
  post: Post;
  featured?: boolean;
  className?: string;
}

/**
 * PostCard — DESIGN.md §5.6. Article with overline row, H3 title, excerpt,
 * tag row and a stretched "read" link whose arrow slides on group hover.
 */
export function PostCard({ post, featured = false, className }: PostCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 rounded-xl border border-border-default bg-surface-secondary p-6",
        featured && "md:col-span-2",
        className
      )}
    >
      <p className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
        <span>{post.category}</span>
        <time dateTime={post.dateTime} className="normal-case tracking-normal">
          {post.date}
        </time>
      </p>

      <h3 className="text-2xl font-medium leading-[1.2] text-text-primary transition-colors duration-200 group-hover:text-accent-primary">
        {post.title}
      </h3>

      <p className="text-base leading-normal text-text-secondary">{post.excerpt}</p>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Tag key={tag.label} label={tag.label} variant={tag.variant} status={tag.status} />
        ))}
      </div>

      <p className="mt-auto">
        <a
          href={post.href ?? "#"}
          className="inline-flex items-center gap-2 font-mono text-sm text-text-primary transition-colors duration-200 after:absolute after:inset-0 hover:text-accent-primary"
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
