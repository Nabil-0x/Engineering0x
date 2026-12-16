import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Button — DESIGN.md §5.3, drawn with the family kit's buttons (.gs-btn):
 * chamfered, 44px tall. Primary = hot (blue temper fill, night text);
 * secondary = cold (night plate with a hairline). Ghost stays a text button.
 */
const buttonVariants = cva(
  "select-none active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "gs-btn gs-btn--hot",
        secondary: "gs-btn gs-btn--cold",
        ghost:
          "inline-flex min-h-[44px] items-center gap-2 px-4 text-base font-medium text-text-primary hover:underline underline-offset-4",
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
            {"…"}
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
