export type Treatment = {
  slug: string;
  concern: string;
  name: string;
  benefit: string;
  href: string;
};

export const treatments: Treatment[] = [
  {
    slug: "acne-treatment",
    concern: "Redakan jerawat aktif & bekasnya",
    name: "Perawatan Jerawat",
    benefit:
      "Solusi medis personal untuk kulit lebih bersih dan tenang dari dalam.",
    href: "/treatments/acne-treatment",
  },
  {
    slug: "pigmentation-treatment",
    concern: "Cerahkan kulit & samarkan flek",
    name: "Perawatan Pigmentasi",
    benefit:
      "Perbaiki tonus kulit dan kurangi hiperpigmentasi secara bertahap.",
    href: "/treatments/pigmentation-treatment",
  },
  {
    slug: "anti-aging-treatment",
    concern: "Cegah penuaan dini dengan natural",
    name: "Anti-Aging",
    benefit:
      "Perawatan peremajaan yang menjaga kekencangan dan kecerahan wajah.",
    href: "/treatments/anti-aging-treatment",
  },
  {
    slug: "laser-treatment",
    concern: "Perbaiki tekstur & kekencangan kulit",
    name: "Laser & Rejuvenation",
    benefit:
      "Teknologi laser medis untuk tekstur kulit lebih halus dan merata.",
    href: "/treatments/laser-treatment",
  },
  {
    slug: "skin-booster",
    concern: "Hidrasi & glow dari dalam",
    name: "Skin Booster",
    benefit:
      "Hidrasi dan nutrisi kulit untuk tampilan segar dan bercahaya natural.",
    href: "/treatments/skin-booster",
  },
  {
    slug: "botox",
    concern: "Perbaikan natural & proporsional",
    name: "Injectables",
    benefit:
      "Perbaikan proporsi wajah dengan pendekatan medis yang presisi.",
    href: "/treatments/botox",
  },
];
