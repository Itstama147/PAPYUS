import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/**
 * FR-H4 — Tabel karakteristik kondensat (batch 400 g).
 */
export function CharacteristicsTable() {
  const rows = [
    ["pH", "3,42", "asam — sesuai kondensat pirolisis"],
    ["TDS", "22,6 ppm", "padatan terlarut rendah"],
    ["Warna", "cokelat tua", "fraksi organik pekat"],
    ["Aroma", "asap", "khas uap kayu-daun terpirolisis"],
    ["Basis", "per batch 400 g", "→ 113 mL kondensat"],
  ] as const;
  return (
    <div
      role="region"
      aria-label="Tabel karakteristik kondensat — gulir mendatar"
      tabIndex={0}
      className="overflow-x-auto rounded-lg focus-visible:ring-2 focus-visible:ring-g-700/40"
    >
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-xs font-bold text-g-900">Parameter</TableHead>
            <TableHead className="text-xs font-bold text-g-900">Nilai</TableHead>
            <TableHead className="text-xs font-bold text-g-900">Catatan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([k, v, n]) => (
            <TableRow key={k} className="border-line">
              <TableCell className="text-xs font-semibold text-ink">{k}</TableCell>
              <TableCell className="text-xs font-black whitespace-nowrap text-g-900">{v}</TableCell>
              <TableCell className="text-xs text-muted-foreground">{n}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/**
 * FR-H5 — Tabel perbandingan: baris PAPYUS disorot kuning.
 */
export function ComparisonTable() {
  const rows = [
    {
      method: "PAPYUS",
      highlight: true,
      cells: [
        "45 menit per batch 400 g",
        "manometer 0,5–1,5 bar · jalur air terisolasi",
        "56 g tertahan ceramic rings — saluran tak mampat",
        "113 mL kondensat + 82 g residu",
      ],
    },
    {
      method: "Tungku drum",
      highlight: false,
      cells: [
        "±3 bulan jalur dekantasi",
        "pemanasan terbuka · tanpa kontrol tekanan",
        "tar lolos — rawan mampat di saluran",
        "umumnya satu produk cair",
      ],
    },
    {
      method: "Insektisida sintetik",
      highlight: false,
      cells: [
        "produk jadi, tanpa olah ulang",
        "dosis & residu kimia perlu dikendalikan",
        "tidak menghasilkan tar",
        "satu produk aktif",
      ],
    },
  ] as const;

  return (
    <div
      role="region"
      aria-label="Tabel perbandingan PAPYUS — gulir mendatar"
      tabIndex={0}
      className="overflow-x-auto rounded-lg focus-visible:ring-2 focus-visible:ring-g-700/40"
    >
      <Table>
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-xs font-bold text-g-900">Metode</TableHead>
            <TableHead className="text-xs font-bold text-g-900">Waktu olah</TableHead>
            <TableHead className="text-xs font-bold text-g-900">Keamanan proses</TableHead>
            <TableHead className="text-xs font-bold text-g-900">Tar</TableHead>
            <TableHead className="text-xs font-bold text-g-900">Output ganda</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow
              key={r.method}
              className={
                "border-line " + (r.highlight ? "bg-y-100 hover:bg-y-100" : "hover:bg-transparent")
              }
            >
              <TableCell className="align-top whitespace-nowrap">
                <span className="text-xs font-black text-ink">{r.method}</span>
                {r.highlight && (
                  <Badge className="mt-1 block w-fit rounded-full bg-g-900 px-2 py-0.5 text-[9px] font-bold text-y-500 hover:bg-g-900">
                    Fokus kami
                  </Badge>
                )}
              </TableCell>
              {r.cells.map((c, i) => (
                <TableCell
                  key={i}
                  className={
                    "align-top text-xs " +
                    (r.highlight ? "font-semibold text-g-900" : "text-muted-foreground")
                  }
                >
                  {c}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
        Sumber: neraca massa PAPYUS (batch 400 g); Ouattara dkk. (2023) untuk jalur
        dekantasi; Saking &amp; Qomariyah (2017) untuk konteks pestisida sintetik.
      </p>
    </div>
  );
}
