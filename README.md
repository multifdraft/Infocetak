# Infocetak.id

Direktori percetakan (Next.js, halaman statis, siap SEO). Awal: Jakarta Selatan dan Depok.
Sumber data: OpenStreetMap (tanpa Google, tanpa biaya API).

## Cara pakai tanpa menginstal apa pun
1. Buat repo baru di GitHub, unggah seluruh isi folder ini (termasuk folder `.github`).
2. Di GitHub: tab **Actions → Import data OpenStreetMap → Run workflow**. Tunggu sampai selesai (beberapa menit). Data masuk ke `data/` dan `public/lokasi.json`.
3. Di Vercel: **Add New → Project → pilih repo ini → Deploy**. Vercel membangun otomatis setiap ada perubahan.
4. Domain: Vercel → Project → Settings → Domains → tambahkan `infocetak.id`, lalu ikuti record DNS yang ditampilkan Vercel (diatur di hPanel Hostinger).
5. Daftarkan `https://infocetak.id/sitemap.xml` di Google Search Console.

## Variabel lingkungan (opsional, di Vercel → Settings → Environment Variables)
- `NEXT_PUBLIC_SITE_URL` — default `https://infocetak.id`
- `NEXT_PUBLIC_KONTAK_EMAIL` — email untuk pemilik usaha yang ingin memperbarui data (link tampil jika diisi)

## Jalankan lokal (opsional)
```
npm install
npm run import
npm run dev
```

## Tambah kota atau layanan
Edit `lib/config.mjs`, jalankan import lagi. Halaman, sitemap, dan metadata dibuat otomatis.

## Catatan
- Layanan tiap percetakan diperkirakan dari nama (mis. "Banner" jika ada kata banner). Akurat setelah pemilik memperbarui data.
- Atribusi OpenStreetMap di footer wajib dipertahankan (lisensi ODbL).
- Impor ulang menimpa `data/percetakan.json`. Jangan sunting file itu manual.
