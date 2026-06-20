export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    id: "natural-results",
    question: "Apakah hasil perawatan akan terlihat natural?",
    answer:
      "Ya — filosofi kami adalah perbaikan natural, bukan transformasi drastis. Setiap rencana perawatan dirancang agar hasil selaras dengan proporsi wajah dan karakter natural Anda. Dokter kami akan menjelaskan ekspektasi realistis saat konsultasi.",
  },
  {
    id: "safety",
    question: "Apakah perawatan aman? Siapa yang melakukan?",
    answer:
      "Semua perawatan dilakukan atau diawasi oleh dokter spesialis kulit dan estetik bersertifikat. Kami menggunakan protokol medis, produk terstandarisasi, dan teknologi yang telah teruji keamanannya.",
  },
  {
    id: "consultation",
    question: "Bagaimana proses konsultasi pertama?",
    answer:
      "Konsultasi dimulai dengan anamnesis kondisi kulit, evaluasi medis, dan diskusi tujuan perawatan Anda. Dokter akan merekomendasikan rencana personal — tanpa tekanan untuk langsung memulai perawatan.",
  },
  {
    id: "recovery",
    question: "Berapa lama pemulihan setelah perawatan?",
    answer:
      "Waktu pemulihan bervariasi tergantung jenis perawatan — dari hampir tanpa jeda aktivitas hingga beberapa hari. Dokter akan menjelaskan timeline pemulihan yang spesifik sebelum Anda memutuskan.",
  },
  {
    id: "pricing",
    question: "Bagaimana informasi biaya perawatan?",
    answer:
      "Biaya dijelaskan secara transparan saat konsultasi, disesuaikan kondisi kulit, jenis perawatan, dan rencana yang direkomendasikan. Kami tidak menerapkan harga paket generik tanpa evaluasi medis.",
  },
  {
    id: "required-consultation",
    question: "Apakah saya harus konsultasi dulu sebelum perawatan?",
    answer:
      "Ya. Konsultasi wajib untuk memastikan perawatan yang tepat dan aman bagi kondisi kulit Anda. Anda dapat menjadwalkan konsultasi melalui formulir di halaman ini atau WhatsApp.",
  },
];
