import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  titleId?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  titleId,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-[680px] md:mb-12",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className="font-display text-[28px] font-semibold leading-[1.2] text-foreground lg:text-[48px]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg md:leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
