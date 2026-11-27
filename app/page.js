import Link from "next/link";
import Terdekat from "@/components/Terdekat";
import { KOTA, LAYANAN } from "@/lib/config.mjs";
import { perKota } from "@/lib/data";

export default function Home() {
  return (
    <>
      <h1>Cari percetakan terdekat</h1>
      <p className="lead">Banner, undangan, jilid skripsi, stiker, dan print. Pilih yang dekat, lalu chat WhatsApp langsung.</p>
      <Terdekat />
      <h2>Pilih kota</h2>
      <div className="grid">
        {KOTA.map((k) => (
          <Link key={k.slug} href={`/${k.slug}`} className="kartu">
            <b>{k.nama}</b>
            <div className="sub">{perKota(k.slug).length} percetakan</div>
          </Link>
        ))}
      </div>
      <h2>Cari berdasarkan layanan</h2>
      <div>
        {KOTA.flatMap((k) => LAYANAN.map((l) => (
          <Link key={k.slug + l.slug} href={`/${k.slug}/${l.slug}`} className="pill">{l.nama} di {k.nama}</Link>
        )))}
      </div>
    </>
  );
}
