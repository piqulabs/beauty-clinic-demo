import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function TreatmentsPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Perawatan"
        title="Perawatan Estetik Medis"
        description="Halaman katalog perawatan akan segera tersedia. Sementara itu, jelajahi rekomendasi perawatan di beranda atau jadwalkan konsultasi personal dengan tim medis kami."
      />
    </MarketingPageShell>
  );
}
