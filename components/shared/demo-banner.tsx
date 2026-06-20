import { siteConfig } from "@/data/site";

export function DemoBanner() {
  return (
    <div
      role="note"
      className="border-b border-border bg-foreground px-4 py-2.5 text-center text-xs leading-relaxed text-white md:text-sm"
    >
      <span className="font-semibold">Demo Website</span>
      <span className="text-white/80">
        {" "}
        — {siteConfig.demoNotice}
      </span>
    </div>
  );
}
