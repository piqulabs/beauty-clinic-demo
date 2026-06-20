"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Container, Section } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { testimonials, testimonialsDisclaimer } from "@/data/testimonials";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () =>
    setActiveIndex((index) => (index === 0 ? testimonials.length - 1 : index - 1));
  const goNext = () =>
    setActiveIndex((index) => (index === testimonials.length - 1 ? 0 : index + 1));

  return (
    <Section ariaLabelledby="testimonials-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Cerita Pasien"
            title="Pengalaman Pasien Kami"
            description="Bagaimana pasien kami menemukan kembali percaya diri melalui perawatan personal."
            titleId="testimonials-title"
          />
          <p className="mb-10 text-sm leading-relaxed text-muted">{testimonialsDisclaimer}</p>
        </Reveal>

        <div className="hidden gap-6 lg:grid lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <TestimonialCard {...item} />
            </Reveal>
          ))}
        </div>

        <div
          className="lg:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonial pasien"
        >
          <Reveal>
            <div aria-live="polite" aria-atomic="true">
              <TestimonialCard {...testimonials[activeIndex]} />
            </div>
          </Reveal>
          <div className="mt-6 flex items-center justify-between">
            <Button
              type="button"
              variant="secondary"
              size="iconSm"
              aria-label="Testimonial sebelumnya"
              onClick={goPrev}
            >
              <ChevronLeft className="size-5" />
            </Button>
            <div className="flex gap-2" role="group" aria-label="Pilih testimonial">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Testimonial ${index + 1} dari ${testimonials.length}`}
                  aria-pressed={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                  className={`size-2 rounded-full transition-all duration-300 ${
                    index === activeIndex ? "scale-110 bg-foreground" : "bg-border hover:bg-foreground/30"
                  }`}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="secondary"
              size="iconSm"
              aria-label="Testimonial berikutnya"
              onClick={goNext}
            >
              <ChevronRight className="size-5" />
            </Button>
          </div>
        </div>

      </Container>
    </Section>
  );
}

function TestimonialCard({
  quote,
  author,
  concern,
}: {
  quote: string;
  author: string;
  concern: string;
}) {
  return (
    <article className="premium-card flex h-full flex-col rounded-[24px] border border-border bg-card p-6 md:p-8">
      <blockquote className="flex-1 text-base leading-relaxed text-foreground md:text-lg">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <footer className="mt-6 flex flex-col gap-2">
        <span className="inline-flex w-fit rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground">
          {concern}
        </span>
        <cite className="not-italic text-sm text-muted">{author}</cite>
      </footer>
    </article>
  );
}
