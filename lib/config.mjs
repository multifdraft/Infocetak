export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://infocetak.id";
export const KONTAK_EMAIL = process.env.NEXT_PUBLIC_KONTAK_EMAIL || "";

// Tambah kota baru di sini, lalu jalankan import lagi.
export const KOTA = [
  { slug: "jakarta-selatan", nama: "Jakarta Selatan", pusat: [-6.2615, 106.8106], radius: 11000 },
  { slug: "depok", nama: "Depok", pusat: [-6.4025, 106.7942], radius: 11000 },
];

export const LAYANAN = [
  { slug: "cetak-banner", nama: "Cetak Banner", kunci: "Banner", info: "spanduk, banner, dan x-banner" },
  { slug: "cetak-undangan", nama: "Cetak Undangan", kunci: "Undangan", info: "undangan pernikahan, ulang tahun, dan acara" },
  { slug: "jilid-skripsi", nama: "Jilid Skripsi", kunci: "Jilid", info: "jilid skripsi, laporan, dan makalah" },
  { slug: "cetak-stiker", nama: "Cetak Stiker", kunci: "Stiker", info: "stiker label, vinyl, dan cutting" },
  { slug: "cetak-poster", nama: "Cetak Poster", kunci: "Poster", info: "poster dan cetak ukuran besar" },
  { slug: "cetak-kemasan", nama: "Cetak Kemasan", kunci: "Kemasan", info: "box, kemasan produk, dan packaging" },
  { slug: "print-fotokopi", nama: "Print & Fotokopi", kunci: "Print", info: "print dokumen, fotokopi, dan scan" },
];

// ikon dan warna per layanan
export const GAYA = {
  Banner: ["🚩", "#e8590c"], Undangan: ["💌", "#d6336c"], Jilid: ["📚", "#5f3dc4"],
  Stiker: ["⭐", "#1098ad"], Poster: ["🖼️", "#f08c00"], Kemasan: ["📦", "#2b8a3e"], Print: ["🖨️", "#1971c2"],
};
