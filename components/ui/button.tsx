import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-white hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(43,33,28,0.08)] active:scale-[0.98]",
        secondary:
          "border border-foreground bg-transparent text-foreground hover:-translate-y-px hover:bg-foreground/5 active:scale-[0.98]",
        ghost:
          "text-foreground hover:bg-foreground/5 active:scale-[0.98]",
        whatsapp:
          "bg-[#25D366] text-white hover:-translate-y-px hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] active:scale-[0.98]",
        link: "text-foreground underline-offset-4 hover:underline p-0 h-auto font-semibold",
      },
      size: {
        sm: "h-10 min-h-10 rounded-[16px] px-4 text-sm",
        md: "h-12 min-h-12 rounded-[16px] px-6 text-sm",
        lg: "h-14 min-h-14 rounded-[16px] px-8 text-base",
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
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
