import { Loader2 } from "lucide-react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-white hover:-translate-y-0.5 hover:bg-[#342820] hover:shadow-[0_10px_28px_rgba(43,33,28,0.16)] active:translate-y-0 active:scale-[0.995]",
        secondary:
          "border border-foreground/75 bg-transparent text-foreground hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground/[0.05] hover:shadow-[0_6px_20px_rgba(43,33,28,0.06)] active:translate-y-0 active:scale-[0.995]",
        ghost:
          "text-foreground hover:bg-foreground/5 active:scale-[0.99]",
        whatsapp:
          "bg-[#25D366] text-white hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(37,211,102,0.25)] active:translate-y-0 active:scale-[0.99]",
        link: "text-foreground underline-offset-4 hover:underline p-0 h-auto font-semibold",
      },
      size: {
        sm: "h-10 min-h-10 rounded-[16px] px-4 text-sm",
        md: "h-12 min-h-12 rounded-[16px] px-6 text-sm",
        lg: "h-14 min-h-14 rounded-[16px] px-8 text-base",
        xl: "h-16 min-h-16 rounded-[18px] px-10 text-[15px] font-semibold tracking-[0.02em]",
        icon: "size-14 min-h-14 rounded-full p-0",
        iconSm: "size-11 min-h-11 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    if (asChild) {
      const Comp = Slot;
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
