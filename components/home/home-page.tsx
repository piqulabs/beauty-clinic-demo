"use client";

import { useEffect } from "react";

import { DemoBanner } from "@/components/shared/demo-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StickyCTABar } from "@/components/layout/sticky-cta-bar";
import { HomepageSections } from "@/components/home/homepage-sections";
import { MobileJumpNav } from "@/components/shared/mobile-jump-nav";
import {
  StickyVisibilityProvider,
  usePastHero,
} from "@/components/shared/sticky-visibility-context";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { cn } from "@/lib/utils";

function HomePageChrome({ children }: { children: React.ReactNode }) {
  const pastHero = usePastHero();

  return (
    <>
      <DemoBanner />
      <Header />
      <MobileJumpNav />
      {children}
      <Footer />
      <StickyCTABar />
      <WhatsAppButton
        source="fab"
        className={cn(
          "fixed right-4 z-40 transition-all duration-500 ease-out md:right-6",
          pastHero ? "bottom-[calc(var(--sticky-bar-height)+1rem+env(safe-area-inset-bottom))] lg:bottom-6" : "bottom-4 lg:bottom-6",
        )}
      />
    </>
  );
}

function AnalyticsBootstrap() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const tracked = target?.closest<HTMLElement>("[data-analytics]");
      if (!tracked) return;

      const payload = {
        event: tracked.dataset.analytics,
        source: tracked.dataset.source ?? "unknown",
        href: tracked.getAttribute("href") ?? undefined,
      };

      window.dispatchEvent(
        new CustomEvent("site-analytics", { detail: payload }),
      );
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

export function HomePage() {
  return (
    <StickyVisibilityProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[16px] focus:bg-foreground focus:px-4 focus:py-2 focus:text-white"
      >
        Lewati ke konten utama
      </a>
      <HomePageChrome>
        <main id="main-content" className="pb-[calc(var(--sticky-bar-height)+1rem+env(safe-area-inset-bottom))] lg:pb-0">
          <HomepageSections />
        </main>
      </HomePageChrome>
      <AnalyticsBootstrap />
    </StickyVisibilityProvider>
  );
}
