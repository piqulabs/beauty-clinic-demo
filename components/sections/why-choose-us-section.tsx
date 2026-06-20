import {
  ClipboardList,
  ScanFace,
  Shield,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container, Section } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { whyChooseUsPillars } from "@/data/site";

const iconMap: Record<
  (typeof whyChooseUsPillars)[number]["icon"],
  LucideIcon
> = {
  stethoscope: Stethoscope,
  "scan-face": ScanFace,
  shield: Shield,
  "clipboard-list": ClipboardList,
};

export function WhyChooseUsSection() {
  return (
    <Section ariaLabelledby="why-choose-us-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Mengapa Lumière"
            title="Mengapa Pasien Mempercayai Kami"
            description="Pendekatan medis yang mengutamakan keamanan, hasil natural, dan pengalaman premium."
            titleId="why-choose-us-title"
          />
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {whyChooseUsPillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <div className="flex flex-col gap-4">
                  <Icon
                    className="size-8 text-accent"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <h3 className="text-xl font-semibold text-foreground lg:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-foreground/70"
          >
            Pelajari Pendekatan Kami
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
