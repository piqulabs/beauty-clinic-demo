"use client";

import { useActionState } from "react";
import Link from "next/link";

import {
  submitConsultation,
  type ConsultationFormState,
} from "@/app/actions/consultation";
import { Container, Section } from "@/components/layout/container";
import { MapEmbed } from "@/components/shared/map-embed";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { consultationProcess, siteConfig } from "@/data/site";
import { treatments } from "@/data/treatments";
import { getWhatsAppUrl } from "@/lib/utils";

const initialState: ConsultationFormState = {};

export function ConversionBandSection() {
  const [state, formAction, pending] = useActionState(
    submitConsultation,
    initialState,
  );
  const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsapp);

  return (
    <Section
      id="konsultasi"
      ariaLabelledby="conversion-title"
      className="border-t border-border bg-beige-band py-20 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Mulai Konsultasi
            </p>
            <h2
              id="conversion-title"
              className="font-display text-[28px] font-semibold leading-[1.2] text-foreground md:text-[40px] lg:text-[48px]"
            >
              Mulai Perjalanan Perawatan Anda dengan Percaya Diri
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Konsultasi personal dengan tim medis kami — rekomendasi
              disesuaikan tujuan dan kondisi kulit Anda.
            </p>

            {state.success ? (
              <div
                className="mt-8 rounded-[24px] border border-border bg-card p-6"
                role="status"
                aria-live="polite"
              >
                <p className="text-lg font-semibold text-foreground">
                  Permintaan konsultasi diterima
                </p>
                <p className="mt-2 text-base text-muted">
                  {state.message} {siteConfig.contact.responseTime}
                </p>
                <Button asChild variant="secondary" className="mt-6">
                  <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </Link>
                </Button>
              </div>
            ) : (
              <form action={formAction} className="mt-8 space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Nama Anda"
                    aria-invalid={Boolean(state.errors?.name)}
                    aria-describedby={state.errors?.name ? "name-error" : undefined}
                  />
                  {state.errors?.name ? (
                    <p id="name-error" className="text-sm text-error">
                      {state.errors.name}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Nomor WhatsApp</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="08xx xxxx xxxx"
                    aria-invalid={Boolean(state.errors?.phone)}
                    aria-describedby={state.errors?.phone ? "phone-error" : undefined}
                  />
                  {state.errors?.phone ? (
                    <p id="phone-error" className="text-sm text-error">
                      {state.errors.phone}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interest">Minat Perawatan</Label>
                  <select
                    id="interest"
                    name="interest"
                    required
                    aria-invalid={Boolean(state.errors?.interest)}
                    aria-describedby={
                      state.errors?.interest ? "interest-error" : undefined
                    }
                    className="flex h-14 w-full rounded-[16px] border border-border bg-card px-4 text-base text-foreground transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Pilih minat perawatan
                    </option>
                    {treatments.map((treatment) => (
                      <option key={treatment.slug} value={treatment.name}>
                        {treatment.name}
                      </option>
                    ))}
                    <option value="Belum yakin — butuh konsultasi">
                      Belum yakin — butuh konsultasi
                    </option>
                  </select>
                  {state.errors?.interest ? (
                    <p id="interest-error" className="text-sm text-error">
                      {state.errors.interest}
                    </p>
                  ) : null}
                </div>
                <p className="text-sm text-muted">
                  Tanpa tekanan · Konsultasi informatif · Privasi dijaga
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    type="submit"
                    size="lg"
                    loading={pending}
                    className="w-full sm:w-auto sm:min-w-[280px]"
                    data-analytics="form_submit"
                  >
                    {pending ? "Mengirim..." : "Kirim Permintaan Konsultasi"}
                  </Button>
                  <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                    <Link
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics="whatsapp_click"
                      data-source="conversion-band"
                    >
                      WhatsApp
                    </Link>
                  </Button>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="premium-card rounded-[24px] border border-border bg-card p-6 md:p-8">
              <h3 className="text-lg font-semibold text-foreground">
                Proses Konsultasi
              </h3>
              <ol className="mt-6 space-y-6">
                {consultationProcess.map((step) => (
                  <li key={step.step} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent text-sm font-semibold text-foreground">
                      {step.step}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 space-y-3 text-sm text-muted">
              <p className="font-semibold text-foreground">{siteConfig.name}</p>
              <p>{siteConfig.contact.address}</p>
              <p>
                {siteConfig.contact.city}, {siteConfig.contact.province}{" "}
                {siteConfig.contact.postalCode}
              </p>
              <p>{siteConfig.contact.hours}</p>
              <p>{siteConfig.contact.phone}</p>
              <p className="font-semibold text-foreground">
                {siteConfig.contact.responseTime}
              </p>
            </div>

            <MapEmbed
              title="Lokasi Lumière Aesthetic Clinic"
              src="https://maps.google.com/maps?q=Senayan%20Jakarta&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="mt-6"
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
