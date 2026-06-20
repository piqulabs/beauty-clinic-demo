"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { ConsultationLink } from "@/components/shared/consultation-link";
import { PremiumImage } from "@/components/shared/premium-image";
import { Container, Section } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { fadeUp, staggerContainer, transition } from "@/lib/motion";
import { getWhatsAppUrl } from "@/lib/utils";

const heroImage =
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80&auto=format&fit=crop";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsapp);

  return (
    <Section
      id="hero"
      className="pb-12 pt-6 md:pb-16 md:pt-10 lg:pb-24 lg:pt-14"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={staggerContainer}
            className="order-1"
          >
            <motion.p
              variants={fadeUp}
              transition={transition.normal}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted"
            >
              Klinik Estetik Medis Premium
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ ...transition.normal, delay: 0.05 }}
              className="font-display text-[36px] font-semibold leading-[1.12] text-foreground lg:text-[64px]"
            >
              Kecantikan Natural, Didukung Keahlian Medis
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ ...transition.normal, delay: 0.1 }}
              className="mt-6 max-w-[540px] text-lg leading-relaxed text-muted md:text-[22px] md:leading-relaxed"
            >
              Perawatan estetik personal dari tim medis berpengalaman — untuk
              kulit lebih sehat dan percaya diri, tanpa tampilan berlebihan.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ ...transition.normal, delay: 0.15 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ConsultationLink source="hero" size="lg" />
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics="whatsapp_click"
                  data-source="hero"
                >
                  WhatsApp
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition.slow, delay: 0.12 }}
            className="order-2"
          >
            <div className="relative mx-auto aspect-[4/5] max-h-[520px] w-full overflow-hidden rounded-[24px] lg:aspect-[3/4] lg:max-h-none lg:min-h-[560px]">
              <PremiumImage
                src={heroImage}
                alt="Wanita dengan kulit sehat di klinik estetik medis premium Lumière"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                wrapperClassName="absolute inset-0"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
