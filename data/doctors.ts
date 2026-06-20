export type Doctor = {
  slug: string;
  name: string;
  credentials: string;
  specialization: string;
  experience: string;
  philosophy: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-amanda-putri",
    name: "dr. Amanda Putri, Sp.KK",
    credentials: "Spesialis Kulit & Kelamin · STR aktif",
    specialization: "Fokus: anti-aging & peremajaan kulit",
    experience: "12+ tahun pengalaman klinis",
    philosophy:
      "Setiap wajah memiliki proporsi unik — perawatan harus memperbaiki, bukan mengubah.",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "dr. Amanda Putri, Sp.KK, spesialis kulit di Lumière Aesthetic Clinic",
    featured: true,
  },
  {
    slug: "dr-sarah-wijaya",
    name: "dr. Sarah Wijaya, Sp.KK",
    credentials: "Spesialis Kulit & Kelamin · STR aktif",
    specialization: "Fokus: jerawat & pigmentasi",
    experience: "9+ tahun pengalaman klinis",
    philosophy:
      "Kulit sehat adalah fondasi kecantikan — pendekatan medis yang tepat dan konsisten.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "dr. Sarah Wijaya, Sp.KK, spesialis kulit di Lumière Aesthetic Clinic",
  },
  {
    slug: "dr-jessica-hartono",
    name: "dr. Jessica Hartono, Sp.BP-RE",
    credentials: "Spesialis Bedah Plastik Rekonstruktif & Estetik",
    specialization: "Fokus: injeksi estetik & harmonisasi wajah",
    experience: "10+ tahun pengalaman klinis",
    philosophy:
      "Perbaikan natural dimulai dari proporsi wajah yang harmonis dan aman.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "dr. Jessica Hartono, spesialis estetik di Lumière Aesthetic Clinic",
  },
  {
    slug: "dr-michelle-tan",
    name: "dr. Michelle Tan, Sp.KK",
    credentials: "Spesialis Kulit & Kelamin · STR aktif",
    specialization: "Fokus: laser & tekstur kulit",
    experience: "8+ tahun pengalaman klinis",
    philosophy:
      "Teknologi modern harus selalu dipadukan dengan penilaian medis yang teliti.",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "dr. Michelle Tan, Sp.KK, spesialis kulit di Lumière Aesthetic Clinic",
  },
];

export const featuredDoctor = doctors.find((d) => d.featured) ?? doctors[0];
export const supportingDoctors = doctors.filter((d) => !d.featured);
