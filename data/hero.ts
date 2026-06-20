/** Editorial hero — clinic environment primary visual */
export const heroImage = {
  src: "/images/heroSection.png",
  alt: "Interior ruang resepsion klinik estetik premium Lumière dengan pencahayaan hangat dan ruang konsultasi luas",
} as const;

/** Dedicated mobile crop — lobby corridor; doctors excluded from frame */
export const heroImageFocal = {
  mobile: "18% 65%",
  mobileLg: "22% 62%",
  desktop: "56% center",
} as const;

export const heroHeadline = "Kecantikan Natural & Medis";

export const heroSubheadline =
  "Konsultasi estetik personal di Jakarta — perawatan dirancang spesialis medis untuk hasil natural dan aman.";

export const heroSocialProof = [
  {
    id: "google-rating",
    value: "4,9",
    label: "Google",
    detail: "Rating",
  },
  {
    id: "patients",
    value: "2.500+",
    label: "Pasien",
    detail: "Puas",
  },
  {
    id: "doctors",
    value: "4",
    label: "Dokter",
    detail: "Bersertifikat",
  },
] as const;
