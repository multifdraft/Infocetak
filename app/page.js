import Link from "next/link";
import Terdekat from "@/components/Terdekat";
import { KOTA, LAYANAN, GAYA } from "@/lib/config.mjs";
import { perKota } from "@/lib/data";

export default function Home() {
  const k0 = KOTA[0];
  return (
    <>
      <section className="hero">
        <h1>Cari percetakan terdekat</h1>
        <p>Banner, undangan, jilid skripsi, stiker, dan print. Pilih yang dekat, lalu chat WhatsApp langsung.</p>
        <Terdekat />
      </section>

      <h2>Mau cetak apa?</h2>
      <div className="stories">
        {LAYANAN.map((l) => {
          const [ik, w] = GAYA[l.kunci];
          return (
            <Link key={l.slug} href={`/${k0.slug}/${l.slug}`} className="st" style={{ background: `linear-gradient(160deg,${w},#101828)` }}>
              <span className="ik">{ik}</span>
              <b>{l.nama}</b>
            </Link>
          );
        })}
      </div>

      <h2>Pilih kota</h2>
      <div className="grid">
        {KOTA.map((k) => (
          <Link key={k.slug} href={`/${k.slug}`} className="kartu">
            <b>📍 {k.nama}</b>
            <div className="sub">{perKota(k.slug).length} percetakan</div>
          </Link>
        ))}
      </div>

      <h2>Semua layanan per kota</h2>
      <div>
        {KOTA.flatMap((k) => LAYANAN.map((l) => (
          <Link key={k.slug + l.slug} href={`/${k.slug}/${l.slug}`} className="pill">{l.nama} di {k.nama}</Link>
        )))}
      </div>
    </>
  );
}
