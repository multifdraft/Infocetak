import Link from "next/link";
import { notFound } from "next/navigation";
import { linkWA } from "@/components/Kartu";
import { SITE_URL, KONTAK_EMAIL } from "@/lib/config.mjs";
import { semua, bySlug, kotaBySlug } from "@/lib/data";

export const generateStaticParams = () => semua().map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }) {
  const p = bySlug(params.slug);
  if (!p) return {};
  const k = kotaBySlug(p.kota);
  return {
    title: `${p.nama} — percetakan di ${p.kecamatan || k.nama}`,
    description: `${p.nama}, ${p.alamat || p.kecamatan || k.nama}. Layanan: ${p.layanan.join(", ")}. Lihat lokasi dan chat WhatsApp.`,
    alternates: { canonical: `/p/${p.slug}` },
  };
}

export default function Detail({ params }) {
  const p = bySlug(params.slug);
  if (!p) notFound();
  const k = kotaBySlug(p.kota);
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: p.nama,
    url: `${SITE_URL}/p/${p.slug}`,
    ...(p.telepon && { telephone: p.telepon }),
    address: { "@type": "PostalAddress", streetAddress: p.alamat || undefined, addressLocality: p.kecamatan || k.nama, addressRegion: k.nama, addressCountry: "ID" },
    geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
  };
  const baris = [["Alamat", p.alamat], ["Kecamatan", p.kecamatan], ["Telepon", p.telepon], ["Jam buka", p.jam], ["Website", p.website]].filter((r) => r[1]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <p className="sub"><Link href={`/${k.slug}`}>← Percetakan di {k.nama}</Link></p>
      <h1>{p.nama}</h1>
      <div>{p.layanan.map((l) => <span key={l} className="pill">{l}</span>)}</div>
      <div className="kartu">
        {baris.map(([a, b]) => <div className="baris" key={a}><span className="sub" style={{ margin: 0 }}>{a}</span><span style={{ textAlign: "right" }}>{b}</span></div>)}
        {baris.length === 0 && <p className="sub">Detail belum lengkap.</p>}
        <div className="aksi" style={{ marginTop: 12 }}>
          {p.wa && <a className="tombol wa" href={linkWA(p)} target="_blank" rel="noopener">💬 Chat WhatsApp</a>}
          <a className="tombol b" href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`} target="_blank" rel="noopener">🧭 Rute</a>
          <a className="tombol" href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=17/${p.lat}/${p.lng}`} target="_blank" rel="noopener">🗺️ Peta</a>
        </div>
      </div>
      {KONTAK_EMAIL && (
        <p className="sub">Pemilik usaha ini? <a href={`mailto:${KONTAK_EMAIL}?subject=${encodeURIComponent("Perbarui data " + p.nama)}`}>Kirim pembaruan data</a>.</p>
      )}
    </>
  );
}
