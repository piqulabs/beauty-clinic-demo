"use server";

import { z } from "zod";

const consultationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama terlalu panjang."),
  phone: z
    .string()
    .trim()
    .min(9, "Nomor WhatsApp tidak valid.")
    .max(20, "Nomor WhatsApp tidak valid.")
    .regex(/^[\d+\s-]+$/, "Gunakan angka valid untuk WhatsApp."),
  interest: z.string().trim().min(1, "Pilih minat perawatan."),
});

export type ConsultationFormState = {
  success?: boolean;
  message?: string;
  errors?: {
    name?: string;
    phone?: string;
    interest?: string;
  };
};

export async function submitConsultation(
  _prevState: ConsultationFormState,
  formData: FormData,
): Promise<ConsultationFormState> {
  const parsed = consultationSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    interest: formData.get("interest"),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        name: fieldErrors.name?.[0],
        phone: fieldErrors.phone?.[0],
        interest: fieldErrors.interest?.[0],
      },
    };
  }

  // Demo pipeline: replace with email/CRM integration in production.
  console.info("[consultation-lead]", {
    ...parsed.data,
    submittedAt: new Date().toISOString(),
  });

  return {
    success: true,
    message:
      "Permintaan konsultasi diterima. Tim kami akan menghubungi Anda melalui WhatsApp.",
  };
}
