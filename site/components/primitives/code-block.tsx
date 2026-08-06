"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Minimal syntax tokenizer — Shiki lands in Phase 3. Token classes are the
 * syntax-* tokens from globals.css (DESIGN.md §2). Comments, strings and
 * keywords win over numbers/function calls at each position.
 */
const TOKEN_PATTERN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(?:const|let|var|function|return|import|from|export|default|async|await|if|else|for|while|new|type|interface|extends|implements|class|try|catch|throw|switch|case|break|continue|true|false|null|undefined|of|in|as)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()/g;

export function highlightCode(code: string): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  TOKEN_PATTERN.lastIndex = 0;
  for (const match of code.matchAll(TOKEN_PATTERN)) {
    if (match.index > lastIndex) {
      nodes.push(<span key={key++}>{code.slice(lastIndex, match.index)}</span>);
    }
    const [full, comment, str, keyword, number] = match;
    const tokenClass = comment
      ? "text-syntax-comment"
      : str
        ? "text-syntax-string"
        : keyword
          ? "text-syntax-keyword"
          : number
            ? "text-syntax-number"
            : "text-syntax-fn";
    nodes.push(
      <span key={key++} className={tokenClass}>
        {full}
      </span>
    );
    lastIndex = match.index + full.length;
  }
  if (lastIndex < code.length) {
    nodes.push(<span key={key++}>{code.slice(lastIndex)}</span>);
  }

  return nodes;
}

export interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

/**
 * CodeBlock — DESIGN.md §5.8. The pre is its own scroll owner; the page never
 * scrolls horizontally. Copy button swaps to a success "copied" label.
 */
export function CodeBlock({ code, language = "typescript", className }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | null>(null);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }, [code]);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-border-default bg-surface-elevated",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-6 py-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy code"}
          className={cn(
            "inline-flex items-center gap-2 rounded-md px-2 py-1 font-mono text-sm transition-colors duration-150",
            copied ? "text-status-success" : "text-text-tertiary hover:text-text-primary"
          )}
        >
          {copied ? (
            <Check aria-hidden className="size-4" />
          ) : (
            <Copy aria-hidden className="size-4" />
          )}
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-text-primary">
        <code aria-label={`${language} code`}>{highlightCode(code)}</code>
      </pre>
    </figure>
  );
}
