import Link from "next/link";

import { ConsultationLink } from "@/components/shared/consultation-link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/utils";

type ConversionInlineCTAProps = {
  source: string;
};

export function ConversionInlineCTA({ source }: ConversionInlineCTAProps) {
  const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsapp);

  return (
    <div className="rounded-[24px] border border-border bg-beige-band px-6 py-8 md:px-10 md:py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
        Konsultasi Personal
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground md:text-3xl">
        Belum yakin perawatan mana yang tepat?
      </h3>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        Konsultasi informatif dengan tim medis kami — tanpa tekanan, rekomendasi
        disesuaikan kondisi kulit Anda.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <ConsultationLink source={source} size="lg" />
        <Button asChild variant="secondary" size="lg">
          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="whatsapp_click"
            data-source={`${source}-whatsapp`}
          >
            Chat WhatsApp
          </Link>
        </Button>
      </div>
    </div>
  );
}
