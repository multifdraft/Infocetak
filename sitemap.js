import { SITE_URL, KOTA, LAYANAN } from "@/lib/config.mjs";
import { semua } from "@/lib/data";

export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now },
    ...KOTA.flatMap((k) => [
      { url: `${SITE_URL}/${k.slug}`, lastModified: now },
      ...LAYANAN.map((l) => ({ url: `${SITE_URL}/${k.slug}/${l.slug}`, lastModified: now })),
    ]),
    ...semua().map((p) => ({ url: `${SITE_URL}/p/${p.slug}`, lastModified: now })),
  ];
}
