import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";

export default function DoctorsPage() {
  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Tim Medis"
        title="Dokter Estetik Medis Kami"
        description="Profil lengkap tim medis Lumière dapat Anda lihat di beranda. Jadwalkan konsultasi untuk rekomendasi perawatan yang disesuaikan kondisi kulit Anda."
      />
    </MarketingPageShell>
  );
}
