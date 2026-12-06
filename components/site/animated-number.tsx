/**
 * Angka untuk seksi sorotan & statistik (FR-B2/B4).
 * Nilai akhir dirender langsung (tanpa animasi hitung) supaya angka
 * selalu terlihat — termasuk saat JavaScript/animasi tidak berjalan.
 */
export function AnimatedNumber({
  to,
  prefix = "",
  suffix = "",
}: {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
}) {
  return (
    <span>
      {prefix}
      {to}
      {suffix}
    </span>
  );
}
