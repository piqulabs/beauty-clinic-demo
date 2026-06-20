import Link from "next/link";

import { DemoBanner } from "@/components/shared/demo-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Container } from "@/components/layout/container";
import { ConsultationLink } from "@/components/shared/consultation-link";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";

type MarketingPageShellProps = {
  children: React.ReactNode;
};

export function MarketingPageShell({ children }: MarketingPageShellProps) {
  return (
    <>
      <DemoBanner />
      <Header />
      <main className="pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-[calc(6rem+env(safe-area-inset-bottom))]">
        {children}
      </main>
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
      <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-foreground md:text-5xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        {description}
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ConsultationLink source={`stub-${slugify(title)}`} size="lg" href={consultationHref} />
        <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
          <Link href={backHref}>{backLabel}</Link>
        </Button>
      </div>
    </Container>
  );
}

function slugify(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}
