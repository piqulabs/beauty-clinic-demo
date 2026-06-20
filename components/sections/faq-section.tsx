"use client";

import { Container, Section } from "@/components/layout/container";
import { ConsultationLink } from "@/components/shared/consultation-link";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/faq";

export function FAQSection() {
  return (
    <Section ariaLabelledby="faq-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Pertanyaan Umum"
            title="Jawaban untuk Pertanyaan Anda"
            description="Transparansi membantu Anda memutuskan dengan tenang."
            titleId="faq-title"
            className="mx-auto text-center"
            align="center"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mx-auto max-w-[680px]">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-10 flex justify-center">
              <ConsultationLink source="faq" size="md" />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
