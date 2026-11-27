import fs from "node:fs";
import path from "node:path";
import { KOTA, LAYANAN } from "./config.mjs";

const kunci = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const slugify = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
function nomorWA(raw) {
  let n = String(raw || "").replace(/[^\d+]/g, "");
  if (n.startsWith("+")) n = n.slice(1); else if (n.startsWith("0")) n = "62" + n.slice(1);
  return /^628\d{7,11}$/.test(n) ? n : "";
}
function bacaJson(nama, awal) {
  try { return JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", nama), "utf8")); } catch { return awal; }
}

let cache, peta;
export function semua() {
  if (!cache) {
    cache = bacaJson("percetakan.json", []);
    const byNama = new Map(cache.map((p) => [kunci(p.nama), p]));

    for (const t of bacaJson("tambahan.json", [])) {
      if (!t || !t.nama || !KOTA.some((k) => k.slug === t.kota)) continue;
      const wa = nomorWA(t.wa);
      const ada = byNama.get(kunci(t.nama));
      if (ada) {
        if (wa && !ada.wa) ada.wa = wa;
        for (const f of ["alamat", "kecamatan", "jam", "website", "telepon"]) if (t[f] && !ada[f]) ada[f] = t[f];
        continue;
      }
      if (typeof t.lat !== "number" || typeof t.lng !== "number") continue;
      const p = {
        id: "t-" + slugify(t.nama), slug: "tambahan-" + slugify(t.nama), nama: String(t.nama).trim(),
        kota: t.kota, alamat: t.alamat || "", kecamatan: t.kecamatan || "", lat: t.lat, lng: t.lng,
        telepon: t.telepon || "", wa, jam: t.jam || "", website: t.website || "",
        layanan: Array.isArray(t.layanan) && t.layanan.length ? t.layanan : ["Print"],
      };
      cache.push(p);
      byNama.set(kunci(p.nama), p);
    }

    const manual = bacaJson("nomor-manual.json", {});
    const m = new Map(Object.entries(manual).map(([k, v]) => [kunci(k), v]));
    cache.forEach((p) => {
      const n = nomorWA(m.get(kunci(p.nama)));
      if (n) p.wa = n;
    });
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
export const perKotaLayanan = (k, kunciL) => perKota(k).filter((p) => p.layanan.includes(kunciL));
export function kecamatan(k) {
  const m = {};
  perKota(k).forEach((p) => p.kecamatan && (m[p.kecamatan] = (m[p.kecamatan] || 0) + 1));
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
}
