import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function PrivacyPolicyPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Legal"
        title="Kebijakan Privasi"
        description="Dokumen kebijakan privasi resmi akan diterbitkan sebelum peluncuran operasional. Website ini saat ini berstatus demo."
      />
    </MarketingPageShell>
  );
}
