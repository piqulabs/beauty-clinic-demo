import Link from "next/link";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ConsultationLinkProps = {
  source: string;
  href?: string;
  className?: string;
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
  children?: React.ReactNode;
  fullWidth?: boolean;
};

export function ConsultationLink({
  source,
  href = "#konsultasi",
  className,
  size = "md",
  variant = "primary",
  children = "Jadwalkan Konsultasi",
  fullWidth,
}: ConsultationLinkProps) {
  return (
    <Button
      asChild
      size={size}
      variant={variant}
      className={cn(fullWidth && "w-full", className)}
    >
      <Link
        href={href}
        data-analytics="cta_consultation_click"
        data-source={source}
      >
        {children}
      </Link>
    </Button>
  );
}
