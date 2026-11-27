import "./globals.css";
import Link from "next/link";
import { SITE_URL, KOTA } from "@/lib/config.mjs";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Infocetak.id — Cari Percetakan Terdekat di Jakarta Selatan & Depok",
    template: "%s | Infocetak.id",
  },
  description: "Direktori percetakan di Jakarta Selatan dan Depok. Cari cetak banner, undangan, jilid, stiker, dan print, lalu chat WhatsApp langsung.",
  openGraph: { type: "website", locale: "id_ID", siteName: "Infocetak.id" },
};
export const viewport = { themeColor: "#1877f2" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="top">
          <div>
            <Link href="/" className="logo">infocetak</Link>
            <nav className="nav">
              {KOTA.map((k) => <Link key={k.slug} href={`/${k.slug}`} className="navl">{k.nama}</Link>)}
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="foot">
          Data lokasi © <a href="https://www.openstreetmap.org/copyright" rel="noopener">kontributor OpenStreetMap</a> (lisensi ODbL).
          Layanan tiap percetakan diperkirakan dari nama dan tag, jadi bisa berbeda dengan aslinya.
        </footer>
      </body>
    </html>
  );
}
