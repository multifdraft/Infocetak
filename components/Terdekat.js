"use client";
import { useState } from "react";
import Link from "next/link";

function km(a, b, c, d) {
  const r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
  const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export default function Terdekat() {
  const [hasil, setHasil] = useState(null);
  const [pesan, setPesan] = useState("");

  function cari() {
    if (!navigator.geolocation) return setPesan("Browser tidak mendukung lokasi. Pilih kota di bawah.");
    setPesan("Mencari lokasi Anda…");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const rows = await (await fetch("/lokasi.json")).json();
          const { latitude: la, longitude: lo } = pos.coords;
          const out = rows
            .map(([slug, nama, , lat, lng, kec]) => ({ slug, nama, kec, jarak: km(la, lo, lat, lng) }))
            .sort((a, b) => a.jarak - b.jarak)
            .slice(0, 15);
          setHasil(out);
          setPesan(out.length ? "" : "Belum ada data percetakan.");
        } catch {
          setPesan("Gagal memuat data. Coba lagi.");
        }
      },
      () => setPesan("Izin lokasi ditolak. Pilih kota di bawah."),
      { timeout: 10000 }
    );
  }

  return (
    <section className="kartu">
      <button className="tombol b" onClick={cari}>📍 Gunakan lokasi saya</button>
      {pesan && <p className="sub">{pesan}</p>}
      {hasil && hasil.map((h) => (
        <div key={h.slug} style={{ padding: "10px 0", borderTop: "1px solid var(--line)" }}>
          <Link href={`/p/${h.slug}`} className="judul">{h.nama}</Link>
          <div className="sub">{h.kec ? h.kec + " · " : ""}{h.jarak.toFixed(1).replace(".", ",")} km dari Anda</div>
        </div>
      ))}
    </section>
  );
}
