import {
  Heart,
  Microscope,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { ScrollFade } from "@/components/shared/scroll-fade";
import { trustBarItems } from "@/data/site";

const iconMap: Record<(typeof trustBarItems)[number]["icon"], LucideIcon> = {
  "shield-check": ShieldCheck,
  microscope: Microscope,
  "user-check": UserCheck,
  heart: Heart,
};

export function TrustBarSection() {
  return (
    <section
      aria-label="Kepercayaan klinik"
      className="border-y border-border bg-beige-band py-8 md:py-10"
    >
      <Container>
        <ScrollFade className="scroll-fade-band">
          <ul className="no-scrollbar flex gap-6 overflow-x-auto md:grid md:grid-cols-4 md:gap-8 md:overflow-visible">
            {trustBarItems.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <li
                  key={item.label}
                  className="flex min-w-[140px] shrink-0 flex-col items-center gap-3 text-center md:min-w-0"
                >
                  <Icon
                    className="size-6 text-foreground"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <span className="text-sm font-semibold leading-snug text-foreground">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </ScrollFade>
      </Container>
    </section>
  );
}
