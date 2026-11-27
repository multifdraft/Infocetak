import fs from "node:fs";
import path from "node:path";
import { KOTA, LAYANAN } from "./config.mjs";

let cache, peta;
export function semua() {
  if (!cache) {
    const f = path.join(process.cwd(), "data", "percetakan.json");
    cache = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
    peta = new Map(cache.map((p) => [p.slug, p]));
  }
  return cache;
}
export const bySlug = (s) => (semua(), peta.get(s));
export const kotaBySlug = (s) => KOTA.find((k) => k.slug === s);
export const layananBySlug = (s) => LAYANAN.find((l) => l.slug === s);
const skor = (p) => (p.wa ? 2 : 0) + (p.telepon ? 1 : 0) + (p.jam ? 1 : 0) + (p.alamat ? 1 : 0) + (p.website ? 1 : 0);
export function perKota(k) {
  return semua().filter((p) => p.kota === k).sort((a, b) => skor(b) - skor(a) || a.nama.localeCompare(b.nama));
}
export const perKotaLayanan = (k, kunci) => perKota(k).filter((p) => p.layanan.includes(kunci));
export function kecamatan(k) {
  const m = {};
  perKota(k).forEach((p) => p.kecamatan && (m[p.kecamatan] = (m[p.kecamatan] || 0) + 1));
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
}
