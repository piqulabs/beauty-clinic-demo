import Link from "next/link";

import { Container, Section } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { TextLink } from "@/components/shared/text-link";
import { treatments } from "@/data/treatments";

export function TreatmentsSection() {
  return (
    <Section ariaLabelledby="treatments-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Perawatan Kami"
            title="Solusi untuk Setiap Kebutuhan Kulit"
            description="Ceritakan kebutuhan kulit Anda — tim medis kami akan merekomendasikan perawatan yang tepat."
            titleId="treatments-title"
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => (
            <Reveal key={treatment.slug} delay={index * 0.04}>
              <article className="premium-card flex h-full flex-col rounded-[24px] border border-border bg-card p-6 md:p-8">
                <h3 className="text-lg font-semibold leading-snug text-foreground">
                  {treatment.concern}
                </h3>
                <p className="mt-2 text-sm text-muted">{treatment.name}</p>
                <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                  {treatment.benefit}
                </p>
                <TextLink href={treatment.href} className="mt-6">
                  Pelajari Perawatan
                </TextLink>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Link
            href="#konsultasi"
            className="text-sm font-semibold text-foreground underline-offset-4 transition-colors duration-200 hover:text-foreground/70 hover:underline"
          >
            Tidak yakin perawatan mana? Jadwalkan konsultasi →
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
