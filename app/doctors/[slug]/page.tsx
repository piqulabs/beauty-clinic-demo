import { notFound } from "next/navigation";

import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";
import { doctors } from "@/data/doctors";

type DoctorDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export default async function DoctorDetailPage({ params }: DoctorDetailPageProps) {
  const { slug } = await params;
  const doctor = doctors.find((item) => item.slug === slug);

  if (!doctor) {
    notFound();
  }

  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Tim Medis"
        title={doctor.name}
        description={`${doctor.philosophy} Profil lengkap dokter akan segera tersedia. Jadwalkan konsultasi untuk rekomendasi perawatan personal.`}
        consultationHref="/#konsultasi"
      />
    </MarketingPageShell>
  );
}
