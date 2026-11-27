// Ambil data percetakan dari OpenStreetMap (Overpass API) untuk semua kota di lib/config.mjs.
// Jalankan: node scripts/import-osm.mjs   (butuh Node 18+, tanpa npm install)
import fs from "node:fs";
import { KOTA } from "../lib/config.mjs";

const ENDPOINTS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
const NAMA = /(^|[^a-z])(print|printing|percetakan|cetak|fotokopi|foto\s?copy|sablon)/i;
const LAYANAN = [
  ["Banner", /banner|spanduk/i], ["Undangan", /undangan/i], ["Jilid", /jilid|skripsi/i],
  ["Stiker", /stiker|sticker/i], ["Poster", /poster/i], ["Kemasan", /kemasan|packaging|\bbox\b/i],
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

function km(a, b, c, d) {
  const r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
  const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
function query(k) {
  const a = `(around:${k.radius},${k.pusat[0]},${k.pusat[1]})`;
  return `[out:json][timeout:120];(nwr["shop"="copyshop"]${a};nwr["craft"="printer"]${a};nwr["name"~"percetakan|cetak|print|fotokopi|foto copy|sablon",i]${a};);out center tags;`;
}
async function ambil(q) {
  for (let i = 0; i < 3; i++) {
    for (const url of ENDPOINTS) {
      try {
        const r = await fetch(url, {
          method: "POST",
          body: "data=" + encodeURIComponent(q),
          headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": "infocetak-import/1.0" },
        });
        if (r.ok) return (await r.json()).elements || [];
        console.warn("  gagal", url, r.status);
      } catch (e) { console.warn("  gagal", url, e.message); }
    }
    await sleep(8000 * (i + 1));
  }
  throw new Error("Overpass tidak merespons. Coba lagi beberapa menit lagi.");
}
function nomorWA(t) {
  const raw = (t["contact:whatsapp"] || t.phone || t["contact:phone"] || "").split(/[;,]/)[0];
  let n = raw.replace(/[^\d+]/g, "");
  if (n.startsWith("+")) n = n.slice(1); else if (n.startsWith("0")) n = "62" + n.slice(1);
  return /^628\d{7,11}$/.test(n) ? n : "";
}

const hasil = new Map();
for (const k of KOTA) {
  console.log("Mengambil", k.nama, "…");
  for (const e of await ambil(query(k))) {
    const t = e.tags || {};
    if (!t.name) continue;
    if (t.shop !== "copyshop" && t.craft !== "printer" && !NAMA.test(t.name)) continue;
    const lat = e.lat ?? e.center?.lat, lng = e.lon ?? e.center?.lon;
    if (lat == null || lng == null) continue;
    const id = e.type[0] + e.id;
    const layanan = LAYANAN.filter(([, re]) => re.test(t.name)).map(([n]) => n);
    if (t.shop === "copyshop" || !layanan.length || /print|fotokopi|foto\s?copy/i.test(t.name)) layanan.push("Print");
    const alamat = [t["addr:street"], t["addr:housenumber"]].filter(Boolean).join(" ") || t["addr:full"] || "";
    hasil.set(id, {
      id, slug: `${slugify(t.name)}-${id}`, nama: t.name.trim(), kota: "", alamat,
      kecamatan: t["addr:suburb"] || t["addr:subdistrict"] || t["addr:district"] || "",
      lat: +lat.toFixed(6), lng: +lng.toFixed(6),
      telepon: (t.phone || t["contact:phone"] || "").split(";")[0].trim(),
      wa: nomorWA(t), jam: t.opening_hours || "", website: t.website || t["contact:website"] || "",
      layanan: [...new Set(layanan)],
    });
  }
  await sleep(10000); // sopan ke server Overpass
}

// tentukan kota = pusat terdekat; buang yang di luar radius
const akhir = [];
for (const p of hasil.values()) {
  const d = KOTA.map((k) => ({ k, j: km(p.lat, p.lng, k.pusat[0], k.pusat[1]) })).sort((a, b) => a.j - b.j)[0];
  if (d.j * 1000 > d.k.radius) continue;
  p.kota = d.k.slug;
  akhir.push(p);
}
akhir.sort((a, b) => a.kota.localeCompare(b.kota) || a.nama.localeCompare(b.nama));

fs.mkdirSync("data", { recursive: true });
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("data/percetakan.json", JSON.stringify(akhir));
fs.writeFileSync("public/lokasi.json", JSON.stringify(akhir.map((p) => [p.slug, p.nama, p.kota, p.lat, p.lng, p.kecamatan])));
for (const k of KOTA) console.log(k.nama + ":", akhir.filter((p) => p.kota === k.slug).length, "percetakan");
