import Link from "next/link";

export function linkWA(p) {
  const t = encodeURIComponent(`Halo ${p.nama}, saya mau tanya harga cetak. (via infocetak.id)`);
  return `https://wa.me/${p.wa}?text=${t}`;
}

export default function Kartu({ p }) {
  return (
    <article className="kartu">
      <Link href={`/p/${p.slug}`} className="judul">{p.nama}</Link>
      <div className="sub">{[p.kecamatan, p.alamat].filter(Boolean).join(" · ") || "Alamat belum tersedia"}</div>
      <div>{p.layanan.map((l) => <span className="pill" key={l}>{l}</span>)}</div>
      <div className="aksi">
        {p.wa && <a className="tombol wa" href={linkWA(p)} target="_blank" rel="noopener">💬 Chat WA</a>}
        <Link className="tombol" href={`/p/${p.slug}`}>Lihat detail</Link>
      </div>
    </article>
  );
}
