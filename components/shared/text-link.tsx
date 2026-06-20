import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
};

export function TextLink({
  href,
  children,
  className,
  showArrow = true,
}: TextLinkProps) {
  return (
    <Link href={href} className={cn("text-link group", className)}>
      {children}
      {showArrow ? (
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden
        />
      ) : null}
    </Link>
  );
}
