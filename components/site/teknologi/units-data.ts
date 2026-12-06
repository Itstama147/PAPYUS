/** Data spesifikasi 4 unit — dipakai Tabs (client) & fallback statis (server). */
export type Unit = {
  value: string;
  label: string;
  title: string;
  desc: string;
  spec: ReadonlyArray<readonly [string, string]>;
};

export const UNITS: readonly Unit[] = [
  {
    value: "reaktor",
    label: "Reaktor",
    title: "Reaktor Pirolisis 3 L",
    desc: "Pemanas kompor portabel dengan pasokan O₂ terbatas — pirolisis umpan 400 g selama 45 menit.",
    spec: [
      ["Kapasitas", "3 L stainless"],
      ["Suhu kerja", "±285 °C"],
      ["Tekanan", "manometer 0,5–1,5 bar"],
      ["Umpan", "400 g daun pepaya kering"],
      ["Pemanas", "kompor portabel · O₂ terbatas"],
    ],
  },
  {
    value: "filter",
    label: "Filter Tar",
    title: "Filter Tar Vertikal",
    desc: "Uap masuk dari inlet atas lalu menembus lapisan ceramic rings — tar tertahan tanpa mampatkan saluran.",
    spec: [
      ["Isi", "ceramic rings (vertikal)"],
      ["Inlet", "atas — uap masuk dari atas"],
      ["Kapasitas tar", "56 g per batch"],
      ["Keunggulan", "saluran tidak pernah mampat"],
    ],
  },
  {
    value: "kondensor",
    label: "Kondensor",
    title: "Kondensor Spiral Tertutup",
    desc: "Koil spiral dengan jaket air; sirkulasi tertutup 12 V menjaga efisiensi kondensasi tanpa boros air.",
    spec: [
      ["Konfigurasi", "koil spiral + jaket air"],
      ["Air pendingin", "8,0 L · pompa 12 V (tertutup)"],
      ["Kenaikan suhu air", "ΔT +12,4 °C (±414,7 kJ)"],
      ["Prinsip", "kondensasi uap bersih"],
    ],
  },
  {
    value: "kolektor",
    label: "Kolektor",
    title: "Kolektor Gravitasi",
    desc: "Kondensat mengalir gravitasi ke botol penampung tanpa pompa — sederhana, murah, mudah dirawat.",
    spec: [
      ["Metode", "gravitasi ke botol penampung"],
      ["Output cair", "113 mL per batch 400 g"],
      ["Kualitas", "pH 3,42 · TDS 22,6 ppm"],
      ["Warna & aroma", "cokelat tua · aroma asap"],
    ],
  },
];
