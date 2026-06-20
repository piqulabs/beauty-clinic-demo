import Link from "next/link";

import { DemoBanner } from "@/components/shared/demo-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/layout/container";
import { ConsultationLink } from "@/components/shared/consultation-link";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

type MarketingPageShellProps = {
  children: React.ReactNode;
};

export function MarketingPageShell({ children }: MarketingPageShellProps) {
  return (
    <>
      <DemoBanner />
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton
        source="fab"
        className="fixed bottom-4 right-4 z-40 md:bottom-6 md:right-6"
      />
    </>
  );
}

type StubPageContentProps = {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  consultationHref?: string;
};

export function StubPageContent({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Kembali ke Beranda",
  consultationHref = "/#konsultasi",
}: StubPageContentProps) {
  return (
    <Container className="py-20 md:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
        {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-foreground md:text-5xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        {description}
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ConsultationLink source={`stub-${slugify(title)}`} size="lg" href={consultationHref} />
        <Link
          href={backHref}
          className="inline-flex h-14 items-center justify-center rounded-[16px] border border-foreground px-8 text-base font-medium text-foreground transition-colors hover:bg-foreground/5"
        >
          {backLabel}
        </Link>
      </div>
    </Container>
  );
}

function slugify(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}
