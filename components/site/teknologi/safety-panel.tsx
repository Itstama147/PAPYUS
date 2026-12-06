import { CheckIcon, ShieldAlertIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/**
 * FR-T5 — Safety alert panel gelap:
 * isolasi jalur air pendingin vs produk + kontrol manometer 0,5–1,5 bar.
 */
export function SafetyPanel() {
  return (
    <Alert className="rounded-2xl border-0 bg-g-900 px-6 py-5 text-[#DDF5D0] [&>svg]:size-6">
      <ShieldAlertIcon className="!size-6 text-y-500" />
      <AlertTitle className="text-base font-extrabold text-white">
        Keselamatan proses — dua kontrol wajib
      </AlertTitle>
      <AlertDescription className="text-sm leading-relaxed text-[#DDF5D0]">
        <ul className="mt-1 flex flex-col gap-2">
          <li className="flex gap-2">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-y-500" aria-hidden />
            <span>
              <strong className="text-white">Isolasi penuh jalur air pendingin vs produk</strong>{" "}
              — air 8,0 L dan pompa 12 V bersirkulasi tertutup, tidak pernah menyentuh jalur uap
              atau kondensat.
            </span>
          </li>
          <li className="flex gap-2">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-y-500" aria-hidden />
            <span>
              <strong className="text-white">Kontrol manometer real-time</strong> — rentang kerja
              aman 0,5–1,5 bar; tutup reaktor diangkat hanya setelah tekanan kembali 0 dan suhu
              dingin.
            </span>
          </li>
        </ul>
      </AlertDescription>
    </Alert>
  );
}
