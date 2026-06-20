"use client";

import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { ConsultationLink } from "@/components/shared/consultation-link";
import { usePastHero } from "@/components/shared/sticky-visibility-context";
import { cn } from "@/lib/utils";

export function StickyCTABar() {
  const pastHero = usePastHero();

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-[45] border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-[transform,opacity] duration-500 ease-out lg:hidden",
        pastHero
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0",
      )}
      aria-hidden={!pastHero}
    >
      <div className="flex items-center gap-2 px-4 py-2.5">
        <ConsultationLink
          source="sticky-bar"
          size="md"
          className="min-h-12 flex-1"
        />
        <WhatsAppButton source="sticky-bar" compact />
      </div>
    </div>
  );
}
