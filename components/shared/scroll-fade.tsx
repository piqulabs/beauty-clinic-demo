import { cn } from "@/lib/utils";

type ScrollFadeProps = {
  children: React.ReactNode;
  className?: string;
};

export function ScrollFade({ children, className }: ScrollFadeProps) {
  return (
    <div className={cn("scroll-fade-x", className)}>
      {children}
    </div>
  );
}
