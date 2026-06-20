import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container, Section } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { treatments } from "@/data/treatments";

export function TreatmentsSection() {
  return (
    <Section ariaLabelledby="treatments-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Perawatan Kami"
            title="Solusi untuk Setiap Kebutuhan Kulit"
            description="Jelaskan concern Anda — tim medis kami akan merekomendasikan perawatan yang tepat."
            titleId="treatments-title"
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => (
            <Reveal key={treatment.slug} delay={index * 0.04}>
              <article className="flex h-full flex-col rounded-[24px] border border-border bg-card p-6 transition-transform duration-200 hover:-translate-y-0.5 md:p-8">
                <h3 className="text-lg font-semibold leading-snug text-foreground">
                  {treatment.concern}
                </h3>
                <p className="mt-2 text-sm text-muted">{treatment.name}</p>
                <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                  {treatment.benefit}
                </p>
                <Link
                  href={treatment.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-foreground/70"
                >
                  Pelajari Perawatan
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            href="#konsultasi"
            className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Tidak yakin perawatan mana? Jadwalkan konsultasi →
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
