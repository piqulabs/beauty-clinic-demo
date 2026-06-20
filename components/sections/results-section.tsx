"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";

import { Container, Section } from "@/components/layout/container";
import { ConversionInlineCTA } from "@/components/shared/conversion-inline-cta";
import { Reveal } from "@/components/shared/reveal";
import { ScrollFade } from "@/components/shared/scroll-fade";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import {
  INITIAL_VISIBLE_RESULTS,
  resultCases,
  resultFilters,
  resultsDisclaimer,
  type ResultCategory,
} from "@/data/results";
import { cn } from "@/lib/utils";

export function ResultsSection() {
  const [activeFilter, setActiveFilter] = useState<ResultCategory | "all">(
    "all",
  );
  const [expanded, setExpanded] = useState(false);

  const filteredCases = useMemo(() => {
    if (activeFilter === "all") return resultCases;
    return resultCases.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const visibleCases = expanded
    ? filteredCases
    : filteredCases.slice(0, INITIAL_VISIBLE_RESULTS);

  return (
    <Section ariaLabelledby="results-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Hasil Perawatan"
            title="Hasil Nyata, Secara Natural"
            description="Contoh perbaikan kulit melalui rencana perawatan personal berbasis pendekatan medis."
            titleId="results-title"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted">
            {resultsDisclaimer}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <ScrollFade className="mb-8">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {resultFilters.map((filter) => {
                const pressed = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => {
                      setActiveFilter(filter.id);
                      setExpanded(false);
                    }}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                      pressed
                        ? "border-foreground bg-foreground text-white"
                        : "border-border bg-card text-foreground hover:border-foreground/30",
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </ScrollFade>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleCases.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="overflow-hidden rounded-[16px] border border-border bg-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-foreground">
                    Ilustrasi Hasil
                  </span>
                </div>
                <div className="space-y-1 p-4 text-sm">
                  <p>
                    <span className="font-semibold text-foreground">Masalah:</span>{" "}
                    <span className="text-muted">{item.concern}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Perawatan:</span>{" "}
                    <span className="text-muted">{item.treatment}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Jangka waktu:</span>{" "}
                    <span className="text-muted">{item.timeframe}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filteredCases.length > INITIAL_VISIBLE_RESULTS && !expanded ? (
          <Reveal className="mt-6 flex justify-center">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setExpanded(true)}
            >
              Tampilkan Lebih Banyak
            </Button>
          </Reveal>
        ) : null}

        <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Link
            href="/results"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-foreground/70"
          >
            Lihat Semua Hasil
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="mt-10">
          <ConversionInlineCTA source="results-mid" />
        </Reveal>
      </Container>
    </Section>
  );
}
