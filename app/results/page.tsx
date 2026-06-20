import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function ResultsPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Hasil Perawatan"
        title="Galeri Hasil Perawatan"
        description="Contoh ilustrasi hasil perawatan tersedia di beranda. Konsultasi dengan tim medis kami untuk memahami ekspektasi hasil yang realistis sesuai kondisi kulit Anda."
      />
    </MarketingPageShell>
  );
}
