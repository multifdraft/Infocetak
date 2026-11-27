import Link from "next/link";
import { notFound } from "next/navigation";
import Kartu from "@/components/Kartu";
import { KOTA, LAYANAN } from "@/lib/config.mjs";
import { kotaBySlug, layananBySlug, perKotaLayanan } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () =>
  KOTA.flatMap((k) => LAYANAN.map((l) => ({ kota: k.slug, layanan: l.slug })));

export function generateMetadata({ params }) {
  const k = kotaBySlug(params.kota), l = layananBySlug(params.layanan);
  if (!k || !l) return {};
  const n = perKotaLayanan(k.slug, l.kunci).length;
  return {
    title: `${l.nama} di ${k.nama}: ${n} pilihan`,
    description: `${l.nama} di ${k.nama} untuk ${l.info}. Lihat ${n} percetakan, lokasi, dan chat WhatsApp langsung.`,
    alternates: { canonical: `/${k.slug}/${l.slug}` },
  };
}

export default function Layanan({ params }) {
  const k = kotaBySlug(params.kota), l = layananBySlug(params.layanan);
  if (!k || !l) notFound();
  const daftar = perKotaLayanan(k.slug, l.kunci);
  return (
    <>
      <p className="sub"><Link href={`/${k.slug}`}>← Semua percetakan di {k.nama}</Link></p>
      <h1>{l.nama} di {k.nama}</h1>
      <p className="lead">Percetakan di {k.nama} untuk {l.info}.</p>
      {daftar.length === 0 && <p className="kosong">Belum ada data untuk layanan ini.</p>}
      {daftar.slice(0, 60).map((p) => <Kartu key={p.slug} p={p} />)}
      <h2>Layanan lain di {k.nama}</h2>
      <div>
        {LAYANAN.filter((x) => x.slug !== l.slug).map((x) => (
          <Link key={x.slug} href={`/${k.slug}/${x.slug}`} className="pill">{x.nama}</Link>
        ))}
      </div>
    </>
  );
}
