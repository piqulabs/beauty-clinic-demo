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
        "fixed inset-x-0 top-16 z-40 border-b border-border bg-card/95 backdrop-blur-md transition-[transform,opacity] duration-500 ease-out lg:hidden",
        pastHero
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100",
      )}
    >
      <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-2.5 scroll-fade-x">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <Link href={link.href} className="chip-link inline-flex min-h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
