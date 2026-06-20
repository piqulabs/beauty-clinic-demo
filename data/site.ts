export const siteConfig = {
  name: "Lumière Aesthetic Clinic",
  tagline: "Natural Beauty. Medical Expertise.",
  description:
    "Klinik estetik medis premium di Jakarta. Perawatan personal dengan hasil natural, dipandu tenaga medis berpengalaman.",
  url: "https://lumiere-aesthetic.demo",
  ogImage:
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80&auto=format&fit=crop",
  locale: "id_ID",
  demoNotice:
    "Konten, foto, dan testimoni bersifat ilustratif untuk keperluan demo website.",
  contact: {
    phone: "+62 21 1234 5678",
    whatsapp: "6281234567890",
    email: "hello@lumiereaesthetic.id",
    address: "Jl. Sudirman No. 45, Senayan",
    city: "Jakarta Selatan",
    province: "DKI Jakarta",
    postalCode: "12190",
    country: "Indonesia",
    hours: "Senin – Sabtu, 09.00 – 20.00 WIB",
    responseTime: "Tim kami akan menghubungi Anda dalam 1×24 jam kerja.",
  },
  social: {
    instagram: "https://instagram.com/lumiereaesthetic",
    tiktok: "https://tiktok.com/@lumiereaesthetic",
  },
  nav: [
    { label: "Perawatan", href: "/treatments" },
    { label: "Dokter", href: "/doctors" },
    { label: "Hasil", href: "/results" },
    { label: "Tentang", href: "/about" },
    { label: "Kontak", href: "/contact" },
  ],
  footerTreatments: [
    { label: "Perawatan Jerawat", href: "/treatments/acne-treatment" },
    { label: "Skin Booster", href: "/treatments/skin-booster" },
    { label: "Anti-Aging", href: "/treatments/anti-aging-treatment" },
    { label: "Laser & Rejuvenation", href: "/treatments/laser-treatment" },
  ],
  footerCompany: [
    { label: "Tentang Kami", href: "/about" },
    { label: "Tim Medis", href: "/doctors" },
    { label: "Hasil Perawatan", href: "/results" },
  ],
  legal: [
    { label: "Kebijakan Privasi", href: "/privacy-policy" },
    { label: "Syarat & Ketentuan", href: "/terms-and-conditions" },
  ],
} as const;

export const trustBarItems = [
  {
    label: "Dokter Bersertifikat",
    icon: "shield-check" as const,
  },
  {
    label: "Teknologi Medis Terkini",
    icon: "microscope" as const,
  },
  {
    label: "Rencana Perawatan Personal",
    icon: "user-check" as const,
  },
  {
    label: "Fokus Hasil Natural",
    icon: "heart" as const,
  },
] as const;

export const medicalCredentials = [
  "Dokter Sp.KK & Sp.BP-RE",
  "STR Aktif",
  "Protokol Medis Terstandar",
] as const;

export const whyChooseUsPillars = [
  {
    title: "Keahlian Medis",
    description: "Setiap perawatan dipimpin oleh tenaga medis berpengalaman.",
    icon: "stethoscope" as const,
  },
  {
    title: "Hasil Natural",
    description:
      "Perbaikan yang mempercantik, bukan mengubah identitas wajah.",
    icon: "scan-face" as const,
  },
  {
    title: "Pengalaman Premium",
    description: "Kenyamanan terjaga dari konsultasi hingga tindak lanjut.",
    icon: "shield" as const,
  },
  {
    title: "Perawatan Personal",
    description:
      "Rencana perawatan disesuaikan kondisi kulit dan tujuan Anda.",
    icon: "clipboard-list" as const,
  },
] as const;

export const consultationProcess = [
  {
    step: 1,
    title: "Isi formulir singkat",
    description: "Ceritakan minat perawatan dan nomor WhatsApp Anda.",
  },
  {
    step: 2,
    title: "Tim medis menghubungi Anda",
    description: "Kami konfirmasi jadwal dan jawab pertanyaan awal.",
  },
  {
    step: 3,
    title: "Konsultasi & rekomendasi personal",
    description: "Rencana perawatan disesuaikan kondisi kulit Anda.",
  },
] as const;
