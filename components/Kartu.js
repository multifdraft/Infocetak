import Link from "next/link";
import { GAYA } from "@/lib/config.mjs";

export function linkWA(p) {
  const t = encodeURIComponent(`Halo ${p.nama}, saya mau tanya harga cetak. (via infocetak.id)`);
  return `https://wa.me/${p.wa}?text=${t}`;
}

export default function Kartu({ p }) {
  const [ikon, warna] = GAYA[p.layanan[0]] || GAYA.Print;
  const hue = [...p.nama].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <article className="kartu post">
      <div className="ph">
        <div className="av" style={{ background: `hsl(${hue} 55% 45%)` }}>{p.nama[0]}</div>
        <div>
          <Link href={`/p/${p.slug}`} className="judul">{p.nama}</Link>
          <div className="sub">{[p.kecamatan, p.alamat].filter(Boolean).join(" · ") || "Alamat belum tersedia"}</div>
        </div>
      </div>
      <Link href={`/p/${p.slug}`} className="cover" style={{ background: `linear-gradient(135deg,${warna},#101828)` }} aria-label={`Lihat ${p.nama}`}>
        <span className="ik">{ikon}</span>
        <b>{p.layanan.join(" · ")}</b>
      </Link>
      <div className="aksi">
        {p.wa && <a className="tombol wa" href={linkWA(p)} target="_blank" rel="noopener">💬 Chat WA</a>}
        <Link className="tombol" href={`/p/${p.slug}`}>Lihat detail</Link>
      </div>
    </article>
  );
}
