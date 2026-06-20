import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function TermsPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Legal"
        title="Syarat & Ketentuan"
        description="Dokumen syarat dan ketentuan resmi akan diterbitkan sebelum peluncuran operasional. Website ini saat ini berstatus demo."
      />
    </MarketingPageShell>
  );
}
