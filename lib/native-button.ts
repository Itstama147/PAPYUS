import { isValidElement } from "react";

/**
 * Resolusi prop `nativeButton` Base UI dari elemen `render`.
 *
 * Base UI memperingatkan (console.error → dev overlay) bila komponen berperan
 * sebagai tombol tetapi elemen yang dirender bukan `<button>` native.
 * - tanpa `render` → biarkan default Base UI (`true`) — tetap <button type=button>
 * - `render={<Link/>}` / `<a>` → `false` — mode non-native (semantik & handler
 *   keyboard mengikuti pola Base UI untuk link-berpenampilan-tombol)
 * - `render={<button>}` → `true`
 *
 * Modul terpisah dari `cn` agar identitas chunk berubah tiap logika ini
 * diperbaiki (cache-buster alami bila ada cache proxy yang basi).
 */
export function resolveNativeButton(render: unknown): boolean | undefined {
  if (render == null) return undefined; // default Base UI (true)
  // ComponentRenderFn: asumsikan non-button (app ini hanya memakai elemen; kembalikan
  // false agar aman dari peringatan native-button) — jarang dipakai, terkoreksi jika perlu.
  if (typeof render === "function") return false;
  // true HANYA bila render adalah elemen <button> native; selain itu (Link/<a>/komp.)
  // → false (mode non-native Base UI).
  return isValidElement(render) && render.type === "button";
}
