import Image from "next/image";

/** Logo mitra & institusi pendukung — dipakai di footer dan halaman Tentang. */
const MITRA = [
  { src: "/images/mitra/itb.png", alt: "Institut Teknologi Bandung" },
  { src: "/images/mitra/diktisaintek.png", alt: "Diktisaintek Berdampak" },
  { src: "/images/mitra/sma-unggul-garuda.png", alt: "SMA Unggul Garuda" },
  { src: "/images/mitra/sman-28.png", alt: "SMAN Negeri 28 Jakarta" },
  { src: "/images/mitra/robotik-28.png", alt: "Robotik 28" },
];

/**
 * Baris logo di kartu putih seragam — kontras aman di latar terang maupun
 * footer gelap. Urutan: institusi penyelenggara → sekolah → unit kegiatan.
 */
export function MitraLogos({
  label,
  tone = "light",
}: {
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div>
      <p
        className={
          tone === "dark"
            ? "text-xs font-bold tracking-widest text-y-500 uppercase"
            : "text-[11px] font-black tracking-widest text-g-900 uppercase"
        }
      >
        {label}
      </p>
      <ul className="mt-4 flex flex-wrap items-center gap-3">
        {MITRA.map((m) => (
          <li
            key={m.src}
            className="flex h-16 w-24 items-center justify-center rounded-2xl bg-white p-2.5 shadow-[0_2px_10px_rgba(20,88,58,0.08)] ring-1 ring-black/5"
          >
            <Image
              src={m.src}
              alt={m.alt}
              width={88}
              height={56}
              className="h-full w-auto max-w-full object-contain"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
