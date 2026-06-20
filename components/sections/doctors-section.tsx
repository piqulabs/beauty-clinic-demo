import { PremiumImage } from "@/components/shared/premium-image";
import { TextLink } from "@/components/shared/text-link";
import { Container, Section } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import {
  featuredDoctor,
  supportingDoctors,
  type Doctor,
} from "@/data/doctors";
import { medicalCredentials } from "@/data/site";

function DoctorCard({
  doctor,
  featured = false,
}: {
  doctor: Doctor;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <article className="premium-card grid overflow-hidden rounded-[24px] border border-border bg-card lg:grid-cols-12">
        <div className="relative aspect-[3/4] lg:col-span-5 lg:min-h-[420px]">
          <PremiumImage
            src={doctor.image}
            alt={doctor.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-top"
            wrapperClassName="absolute inset-0"
          />
        </div>
        <div className="flex flex-col justify-center p-6 lg:col-span-7 lg:p-10">
          <h3 className="text-2xl font-semibold text-foreground lg:text-3xl">
            {doctor.name}
          </h3>
          <p className="mt-2 text-sm font-medium text-muted">{doctor.credentials}</p>
          <p className="mt-3 text-base text-foreground">{doctor.specialization}</p>
          <p className="mt-2 text-sm text-muted">{doctor.experience}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {doctor.philosophy}
          </p>
          <TextLink href={`/doctors/${doctor.slug}`} className="mt-6">
            Lihat Profil Lengkap
          </TextLink>
        </div>
      </article>
    );
  }

  return (
    <article className="premium-card overflow-hidden rounded-[24px] border border-border bg-card">
      <div className="relative aspect-[3/4]">
        <PremiumImage
          src={doctor.image}
          alt={doctor.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top"
          wrapperClassName="absolute inset-0"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
        <p className="mt-1 text-sm text-muted">{doctor.credentials}</p>
        <p className="mt-2 text-sm text-foreground">{doctor.specialization}</p>
        <TextLink href={`/doctors/${doctor.slug}`} className="mt-4">
          Lihat Profil Lengkap
        </TextLink>
      </div>
    </article>
  );
}

export function DoctorsSection() {
  return (
    <Section ariaLabelledby="doctors-title">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Tim Medis Kami"
            title="Kenali Dokter Estetik Medis Kami"
            description="Setiap perawatan dimulai dengan profesional medis yang memahami tujuan dan kondisi kulit Anda."
            titleId="doctors-title"
          />
        </Reveal>

        <Reveal delay={0.04}>
          <ul className="mb-10 flex flex-wrap gap-2">
            {medicalCredentials.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors duration-200 hover:border-foreground/20 md:text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05}>
          <DoctorCard doctor={featuredDoctor} featured />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {supportingDoctors.map((doctor, index) => (
            <Reveal key={doctor.slug} delay={0.1 + index * 0.05}>
              <DoctorCard doctor={doctor} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <TextLink href="/doctors">Lihat Semua Dokter</TextLink>
        </Reveal>
      </Container>
    </Section>
  );
}
