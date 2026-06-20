"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ConsultationLink } from "@/components/shared/consultation-link";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || !menuRef.current) return;

    const focusable = menuRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-[250ms] ease-out",
          scrolled
            ? "border-b border-border bg-card"
            : "border-b border-transparent bg-background/80 backdrop-blur-sm",
        )}
      >
        <Container as="div" className="flex h-16 items-center justify-between lg:h-[72px]">
          <Link
            href="/"
            className="font-display text-xl font-semibold tracking-tight text-foreground lg:text-2xl"
            aria-label={`${siteConfig.name} — Beranda`}
          >
            Lumière
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Navigasi utama"
          >
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-foreground/70"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ConsultationLink
              source="header-desktop"
              className="hidden lg:inline-flex"
            />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-[16px] text-foreground lg:hidden"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </Container>
      </header>

      {menuOpen ? (
        <div
          ref={menuRef}
          className="fixed inset-0 z-40 bg-card pt-16 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <Container className="flex h-[calc(100dvh-4rem)] flex-col">
            <nav className="flex flex-col" aria-label="Navigasi mobile">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-12 items-center border-b border-border text-lg font-medium text-foreground"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pb-8">
              <ConsultationLink source="mobile-menu" size="lg" fullWidth />
            </div>
          </Container>
        </div>
      ) : null}
    </>
  );
}
