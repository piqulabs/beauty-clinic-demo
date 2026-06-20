export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  concern: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Jerawatku sudah coba banyak produk. Setelah konsultasi di sini, perawatannya jelas dan hasilnya bertahap — kulitku jauh lebih tenang dan percaya diri.",
    author: "R.A.",
    concern: "Perawatan Jerawat",
  },
  {
    id: "t2",
    quote:
      "Yang paling saya suka, dokternya jujur dan tidak menawarkan perawatan berlebihan. Hasilnya natural — teman-teman bilang saya terlihat segar, bukan berubah.",
    author: "D.M.",
    concern: "Anti-Aging",
  },
  {
    id: "t3",
    quote:
      "Pertama kali ke klinik estetik dan sempat nervous. Tim di Lumière sangat sabar menjelaskan prosesnya. Flek hitam saya memang membaik bertahap.",
    author: "S.K.",
    concern: "Perawatan Pigmentasi",
  },
];

export const testimonialsDisclaimer =
  "Contoh pengalaman pasien untuk ilustrasi demo klinik.";
