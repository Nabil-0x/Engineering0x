import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Button — DESIGN.md §5.3.
 * Primary text `#04121A` is the sanctioned on-accent ink from §5.3 (dark text
 * on cyan); every other color references a globals.css token.
 */
const buttonVariants = cva(
  "inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-base font-medium select-none transition duration-150 ease-out active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-accent-primary text-[#04121A] hover:brightness-110",
        secondary:
          "border border-border-default bg-surface-elevated text-text-primary hover:brightness-110",
        ghost: "text-text-primary hover:underline underline-offset-4",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, className }))}
        ref={ref}
        aria-busy={loading || undefined}
        {...(asChild ? {} : { disabled: disabled || loading })}
        {...props}
      >
        {loading ? (
          <span className="font-mono animate-pulse" aria-hidden>
            {"\u2026"}
          </span>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
