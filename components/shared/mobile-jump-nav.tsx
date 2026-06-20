"use client";

import Link from "next/link";

import { usePastHero } from "@/components/shared/sticky-visibility-context";
import { cn } from "@/lib/utils";

const links = [
  { label: "Dokter", href: "#doctors-title" },
  { label: "Hasil", href: "#results-title" },
  { label: "FAQ", href: "#faq-title" },
  { label: "Hubungi", href: "#konsultasi" },
] as const;

export function MobileJumpNav() {
  const pastHero = usePastHero();

  return (
    <nav
      aria-label="Navigasi cepat"
      className={cn(
        "fixed inset-x-0 top-16 z-40 border-b border-border bg-card/95 backdrop-blur-sm transition-transform duration-300 lg:hidden",
        pastHero ? "translate-y-0" : "-translate-y-full pointer-events-none",
      )}
    >
      <ul className="flex gap-1 overflow-x-auto px-4 py-2 no-scrollbar scroll-fade-x">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <Link
              href={link.href}
              className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
