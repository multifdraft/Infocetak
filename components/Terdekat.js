"use client";
import { useState } from "react";
import Link from "next/link";

function km(a, b, c, d) {
  const r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
  const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export default function Terdekat() {
  const [rows, setRows] = useState(null);
  const [hasil, setHasil] = useState(null);
  const [pesan, setPesan] = useState("");

  async function muat() {
    if (rows) return rows;
    const r = await (await fetch("/lokasi.json")).json();
    setRows(r);
    return r;
  }
  async function ketik(v) {
    setHasil(null);
    const t = v.trim().toLowerCase();
    if (t.length < 2) return setPesan("");
    try {
      const r = await muat();
      const out = r
        .filter((x) => x[1].toLowerCase().includes(t) || (x[5] || "").toLowerCase().includes(t))
        .slice(0, 10)
        .map(([slug, nama, , , , kec]) => ({ slug, nama, kec }));
      setHasil(out);
      setPesan(out.length ? "" : "Tidak ditemukan. Coba kata lain.");
    } catch { setPesan("Gagal memuat data. Coba lagi."); }
  }
  function cari() {
    if (!navigator.geolocation) return setPesan("Browser tidak mendukung lokasi. Pilih kota di bawah.");
    setPesan("Mencari lokasi Anda…");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const r = await muat();
          const { latitude: la, longitude: lo } = pos.coords;
          const out = r
            .map(([slug, nama, , lat, lng, kec]) => ({ slug, nama, kec, jarak: km(la, lo, lat, lng) }))
            .sort((a, b) => a.jarak - b.jarak)
            .slice(0, 15);
          setHasil(out);
          setPesan(out.length ? "" : "Belum ada data percetakan.");
        } catch { setPesan("Gagal memuat data. Coba lagi."); }
      },
      () => setPesan("Izin lokasi ditolak. Ketik nama atau kecamatan di atas."),
      { timeout: 10000 }
    );
  }

  return (
    <div className="box">
      <input className="cari" type="search" placeholder="Cari nama percetakan atau kecamatan…" aria-label="Cari" onChange={(e) => ketik(e.target.value)} />
      <button className="tombol b" onClick={cari}>📍 Gunakan lokasi saya</button>
      {pesan && <p className="sub">{pesan}</p>}
      {hasil && hasil.map((h) => (
        <div key={h.slug} className="baris">
          <div>
            <Link href={`/p/${h.slug}`} className="judul">{h.nama}</Link>
            <div className="sub">{h.kec || "Jakarta Selatan / Depok"}</div>
          </div>
          {h.jarak != null && <b style={{ color: "var(--blue)", whiteSpace: "nowrap" }}>{h.jarak.toFixed(1).replace(".", ",")} km</b>}
        </div>
      ))}
    </div>
  );
}
