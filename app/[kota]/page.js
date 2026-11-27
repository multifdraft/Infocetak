import Link from "next/link";
import { notFound } from "next/navigation";
import Kartu from "@/components/Kartu";
import { KOTA, LAYANAN } from "@/lib/config.mjs";
import { kotaBySlug, perKota, kecamatan } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => KOTA.map((k) => ({ kota: k.slug }));

export function generateMetadata({ params }) {
  const k = kotaBySlug(params.kota);
  if (!k) return {};
  const n = perKota(k.slug).length;
  return {
    title: `Percetakan di ${k.nama}: ${n} tempat cetak`,
    description: `Daftar ${n} percetakan di ${k.nama}. Cari cetak banner, undangan, jilid, stiker, dan print, lalu chat WhatsApp langsung.`,
    alternates: { canonical: `/${k.slug}` },
  };
}

export default function Kota({ params }) {
  const k = kotaBySlug(params.kota);
  if (!k) notFound();
  const daftar = perKota(k.slug);
  return (
    <>
      <h1>Percetakan di {k.nama}</h1>
      <p className="lead">{daftar.length} percetakan terdata di {k.nama}.</p>
      <div>
        {LAYANAN.map((l) => <Link key={l.slug} href={`/${k.slug}/${l.slug}`} className="pill">{l.nama}</Link>)}
      </div>
      {daftar.length === 0 && <p className="kosong">Data untuk kota ini belum diimpor.</p>}
      {daftar.slice(0, 60).map((p) => <Kartu key={p.slug} p={p} />)}
      {daftar.length > 60 && <p className="sub">Menampilkan 60 teratas. Pilih layanan di atas untuk daftar yang lebih spesifik.</p>}
      {kecamatan(k.slug).length > 0 && (
        <>
          <h2>Per kecamatan</h2>
          <div>{kecamatan(k.slug).map(([n, c]) => <span key={n} className="pill">{n} ({c})</span>)}</div>
        </>
      )}
    </>
  );
}
