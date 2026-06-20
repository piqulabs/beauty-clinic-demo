import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function ContactPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Kontak"
        title="Hubungi Lumière"
        description="Formulir konsultasi dan informasi kontak lengkap tersedia di beranda. Anda juga dapat langsung menghubungi kami melalui WhatsApp."
        backLabel="Kembali ke Beranda"
        backHref="/"
        consultationHref="/#konsultasi"
      />
    </MarketingPageShell>
  );
}
