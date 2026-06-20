export type ResultCategory = "jerawat" | "pigmentasi" | "anti-aging" | "skin-booster";

export type ResultCase = {
  id: string;
  category: ResultCategory;
  concern: string;
  treatment: string;
  timeframe: string;
  image: string;
  imageAlt: string;
};

export const resultFilters: { id: ResultCategory | "all"; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "jerawat", label: "Jerawat" },
  { id: "pigmentasi", label: "Pigmentasi" },
  { id: "anti-aging", label: "Anti-aging" },
  { id: "skin-booster", label: "Skin Booster" },
];

export const resultCases: ResultCase[] = [
  {
    id: "acne-01",
    category: "jerawat",
    concern: "Jerawat aktif & kemerahan",
    treatment: "Chemical Peeling + Skin Booster",
    timeframe: "8 minggu",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "Ilustrasi hasil perawatan jerawat — kulit tampak lebih tenang setelah 8 minggu",
  },
  {
    id: "pigment-01",
    category: "pigmentasi",
    concern: "Flek hitam & kulit kusam",
    treatment: "Pico Laser + Skin Brightening",
    timeframe: "12 minggu",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "Ilustrasi hasil perawatan pigmentasi — tona kulit lebih merata setelah 12 minggu",
  },
  {
    id: "aging-01",
    category: "anti-aging",
    concern: "Garisi halus & kekencangan",
    treatment: "Program Anti-Aging + Skin Booster",
    timeframe: "10 minggu",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "Ilustrasi hasil perawatan anti-aging — tampilan kulit lebih segar setelah 10 minggu",
  },
  {
    id: "booster-01",
    category: "skin-booster",
    concern: "Kulit dehidrasi & kusam",
    treatment: "Seri Skin Booster",
    timeframe: "6 minggu",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80&auto=format&fit=crop",
    imageAlt:
      "Ilustrasi hasil skin booster — kulit tampak lebih lembap dan bercahaya",
  },
];

export const resultsDisclaimer =
  "Hasil setiap individu bervariasi. Foto di halaman ini bersifat ilustratif untuk demo website, bukan pasien aktual.";

export const INITIAL_VISIBLE_RESULTS = 2;
