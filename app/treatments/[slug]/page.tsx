import { notFound } from "next/navigation";

import {
  MarketingPageShell,
  StubPageContent,
} from "@/components/layout/marketing-page-shell";
import { treatments } from "@/data/treatments";

type TreatmentDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.slug }));
}

export default async function TreatmentDetailPage({
  params,
}: TreatmentDetailPageProps) {
  const { slug } = await params;
  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) {
    notFound();
  }

  return (
    <MarketingPageShell>
      <StubPageContent
        eyebrow="Perawatan"
        title={treatment.name}
        description={`${treatment.benefit} Halaman detail perawatan akan segera tersedia. Jadwalkan konsultasi untuk rencana perawatan personal.`}
        consultationHref="/#konsultasi"
      />
    </MarketingPageShell>
  );
}
