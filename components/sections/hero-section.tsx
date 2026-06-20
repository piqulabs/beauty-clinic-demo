"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { ConsultationLink } from "@/components/shared/consultation-link";
import { PremiumImage } from "@/components/shared/premium-image";
import { Container, Section } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  heroHeadline,
  heroImage,
  heroSocialProof,
  heroSubheadline,
} from "@/data/hero";
import { siteConfig } from "@/data/site";
import { fadeUp, staggerContainer, transition } from "@/lib/motion";
import { cn, getWhatsAppUrl } from "@/lib/utils";

function HeroSocialProof({ className }: { className?: string }) {
  return (
    <div className={cn("hero-social-proof", className)}>
      <ul className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-stretch sm:gap-x-8 sm:gap-y-4">
        {heroSocialProof.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              "flex flex-col",
              index > 0 && "sm:border-l sm:border-foreground/10 sm:pl-8",
            )}
          >
            <span className="hero-stat-value font-display text-[24px] font-semibold leading-none tracking-tight sm:text-[32px]">
              {item.value}
              {item.id === "google-rating" ? (
                <span className="ml-0.5 text-accent" aria-hidden>
                  ★
                </span>
              ) : null}
            </span>
            <span className="hero-stat-label mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] sm:mt-1.5 sm:text-[11px]">
              {item.label}
            </span>
            <span className="hero-stat-detail text-[11px] sm:text-xs">
              {item.detail}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeroCopyBlock({
  prefersReducedMotion,
  whatsappUrl,
  socialProofClassName,
  headlineClassName,
  leadClassName,
  ctaClassName,
}: {
  prefersReducedMotion: boolean | null;
  whatsappUrl: string;
  socialProofClassName?: string;
  headlineClassName?: string;
  leadClassName?: string;
  ctaClassName?: string;
}) {
  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      variants={staggerContainer}
      className="w-full max-w-[30rem] lg:max-w-[28rem] xl:max-w-[30rem]"
    >
      <motion.p
        variants={fadeUp}
        transition={transition.normal}
        className="hero-eyebrow mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] lg:mb-5"
      >
        <span className="h-px w-10 bg-accent" aria-hidden />
        Klinik Estetik Medis Premium · Jakarta
      </motion.p>

      <motion.h1
        variants={fadeUp}
        transition={{ ...transition.normal, delay: 0.05 }}
        className={cn(
          "hero-headline max-w-[14ch] font-display text-[34px] font-semibold leading-[1.06] sm:text-[38px] lg:text-[54px] lg:leading-[1.04] xl:text-[60px]",
          headlineClassName,
        )}
      >
        {heroHeadline}
      </motion.h1>

      <motion.p
        variants={fadeUp}
        transition={{ ...transition.normal, delay: 0.1 }}
        className={cn(
          "hero-lead mt-5 max-w-[28rem] text-base leading-relaxed lg:mt-6 md:text-lg md:leading-relaxed",
          leadClassName,
        )}
      >
        {heroSubheadline}
      </motion.p>

      <motion.div
        variants={fadeUp}
        transition={{ ...transition.normal, delay: 0.15 }}
        className={cn(
          "mt-8 flex flex-col gap-3 lg:mt-10 lg:flex-row lg:items-center lg:gap-4",
          ctaClassName,
        )}
      >
        <ConsultationLink
          source="hero"
          size="xl"
          variant="primary"
          className="hero-cta-primary w-full lg:w-auto"
        />
        <Button
          asChild
          variant="secondary"
          size="xl"
          className="hero-cta-secondary w-full lg:w-auto"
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

      <motion.div
        variants={fadeUp}
        transition={{ ...transition.normal, delay: 0.2 }}
      >
        <HeroSocialProof className={socialProofClassName} />
      </motion.div>
    </motion.div>
  );
}

function HeroMobile({ whatsappUrl }: { whatsappUrl: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="hero-mobile lg:hidden">
      <Container className="hero-mobile-content py-8 sm:py-9">
        <HeroCopyBlock
          prefersReducedMotion={prefersReducedMotion}
          whatsappUrl={whatsappUrl}
          socialProofClassName="pt-7"
        />
      </Container>

      <div className="hero-mobile-visual relative w-full overflow-hidden">
        <div
          aria-hidden
          className="hero-mobile-visual-fade pointer-events-none absolute inset-x-0 top-0 z-[2] h-12"
        />
        <PremiumImage
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="hero-mobile-image object-cover"
          wrapperClassName="absolute inset-0 bg-border/20"
        />
      </div>
    </div>
  );
}

function HeroDesktop({ whatsappUrl }: { whatsappUrl: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="hero-campaign-stage relative hidden min-h-0 w-full bg-background lg:block lg:aspect-[16/9] lg:max-h-[min(88vh,900px)]">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...transition.slow, delay: 0.04 }}
        className="absolute inset-0"
      >
        <PremiumImage
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="hero-campaign-image object-cover"
          wrapperClassName="absolute inset-0 bg-background"
        />
      </motion.div>

      <div aria-hidden className="hero-campaign-overlay absolute inset-0 z-[1]" />

      <Container className="relative z-10 flex min-h-0 flex-col justify-center py-20 lg:absolute lg:inset-0">
        <HeroCopyBlock
          prefersReducedMotion={prefersReducedMotion}
          whatsappUrl={whatsappUrl}
          socialProofClassName="pt-7"
        />
      </Container>
    </div>
  );
}

export function HeroSection() {
  const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsapp);

  return (
    <Section id="hero" className="relative !py-0">
      <HeroMobile whatsappUrl={whatsappUrl} />
      <HeroDesktop whatsappUrl={whatsappUrl} />
    </Section>
  );
}
