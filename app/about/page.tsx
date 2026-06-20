import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function AboutPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Tentang Kami"
        title="Pendekatan Medis Lumière"
        description="Lumière adalah klinik estetik medis premium yang mengutamakan keamanan, hasil natural, dan pengalaman perawatan personal. Pelajari lebih lanjut melalui konsultasi dengan tim medis kami."
      />
    </MarketingPageShell>
  );
}
