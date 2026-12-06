/** 5 tahap operasi (Bab 5.1 proposal) — dipakai Accordion & fallback statis. */
export type Step = {
  readonly id: string;
  readonly title: string;
  readonly body: string;
};

export const STEPS: readonly Step[] = [
  {
    id: "tahap-1",
    title: "1 · Persiapan",
    body: "400 g daun pepaya dicacah dan dikeringkan. Periksa reaktor, jalur filter, kondensor, lalu isi reservoir air pendingin 8,0 L sebelum menyalakan kompor.",
  },
  {
    id: "tahap-2",
    title: "2 · Pirolisis",
    body: "Pemanasan minim oksigen selama 45 menit. Uap mulai terbentuk sejak menit ke-20; suhu dijaga ±285 °C dan tekanan 0,5–1,5 bar lewat manometer.",
  },
  {
    id: "tahap-3",
    title: "3 · Filtrasi Tar",
    body: "Uap masuk dari inlet atas dan menembus lapisan ceramic rings. 56 g tar per batch tertahan di sini sehingga saluran tidak pernah mampat.",
  },
  {
    id: "tahap-4",
    title: "4 · Kondensasi & Panen",
    body: "Uap bersih mengembun di koil spiral; air pendingin 12 V bersirkulasi tertutup (ΔT +12,4 °C). Kondensat mengalir gravitasi — 113 mL per batch.",
  },
  {
    id: "tahap-5",
    title: "5 · Penutupan",
    body: "Api dimatikan dan sistem didinginkan perlahan, lalu 82 g residu padat diangkat dari reaktor. Semua unit dibilas untuk batch berikutnya.",
  },
];
