# bellaaprilia — website pribadi Bella Aprilia

Website pribadi dengan tema bunga dan pink, dibuat dengan **Next.js 16**, **Tailwind CSS 4**, **Motion** (animasi), dan **Supabase** (database, login, dan penyimpanan gambar). Siap di-deploy ke **Vercel**.

## Isi website

| Halaman | Alamat | Keterangan |
|---|---|---|
| Beranda | `/` | Pembuka, tentang singkat, menu jelajah, Pojok Belajar, Rekomendasi, Portofolio, Catatan, ajakan terhubung |
| Tentang | `/tentang` | Cerita, angka pencapaian, perjalanan, tombol unduh CV |
| Portofolio | `/portofolio` dan `/portofolio/[slug]` | Daftar karya dan halaman detail |
| Catatan | `/catatan` dan `/catatan/[slug]` | Blog dengan filter kategori |
| Pojok Belajar | `/belajar` | Template dan panduan gratis |
| Rekomendasi | `/rekomendasi` | Katalog affiliate dengan filter kategori |
| Kontak | `/kontak` | Formulir pesan (tersimpan di Supabase) |
| Toko | `/toko` | **Disembunyikan dulu**. Nyalakan di `src/lib/site.ts` → `features.toko = true` |
| Dashboard | `/admin` | Login, kelola semua isi, unggah gambar, baca pesan masuk |

Selama Supabase belum dihubungkan, website tetap jalan memakai **data contoh** dari `src/lib/dummy.ts`.

---

## 1. Menjalankan di komputer sendiri

Butuh **Node.js 20 atau lebih baru** (cek dengan `node -v`).

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Semua halaman sudah bisa dilihat dengan data contoh.

## 2. Menghubungkan Supabase

1. Buka project Supabase kamu → **SQL Editor** → **New query**.
2. Salin seluruh isi `supabase/schema.sql`, tempel, lalu **Run**.
   - Baris terakhir file itu mendaftarkan email admin. Ganti emailnya kalau kamu login memakai email lain.
3. (Opsional) Jalankan juga `supabase/seed.sql` supaya dashboard langsung berisi data contoh yang bisa diedit.
4. Buat akun login: **Authentication → Users → Add user → Create new user**. Isi email yang sama dengan langkah 2, buat kata sandi, dan centang **Auto Confirm User**.
5. Supaya orang lain tidak bisa mendaftar: **Authentication → Sign In / Providers → Email** → matikan **Allow new users to sign up**.
6. Salin `.env.example` menjadi `.env.local`, lalu isi dari **Project Settings → API** (atau tombol **Connect** di dashboard Supabase):

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxx
   ```

   Kunci lama bernama `anon` juga bisa dipakai lewat `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
7. Matikan server (Ctrl + C) lalu jalankan lagi `npm run dev`.
8. Buka http://localhost:3000/admin/login dan masuk.

> Jangan pernah memasukkan kunci `service_role` / `secret` ke file ini. Website hanya butuh kunci publik.

## 3. Online di Vercel

1. Unggah folder ini ke repository GitHub baru (misalnya `bellaaprilia`).
2. Di Vercel: **Add New → Project** → pilih repository tersebut.
3. Di **Environment Variables**, isi tiga variabel dari `.env.example` (untuk `NEXT_PUBLIC_SITE_URL`, isi alamat Vercel-mu, misalnya `https://bellaaprilia.vercel.app`).
4. Klik **Deploy**. Setiap kali ada perubahan yang di-push ke GitHub, Vercel otomatis memperbarui website.

Isi dari dashboard (catatan, portofolio, rekomendasi) langsung tampil di website dalam ±1 menit tanpa perlu deploy ulang.

---

## Mengubah tampilan dan teks

| Yang ingin diubah | File |
|---|---|
| Nama, email, link LinkedIn/Instagram, link CV, fitur Toko | `src/lib/site.ts` |
| Menu dan kategori | `src/lib/site.ts` |
| Warna dan huruf | `src/app/globals.css` (bagian `@theme`) |
| Foto profil | ganti `public/images/bella.jpg` |
| File CV | taruh di `public/cv-bella-aprilia.pdf` |
| Teks beranda | `src/app/(site)/page.tsx` dan `src/components/site/Hero.tsx` |
| Teks halaman Tentang | `src/app/(site)/tentang/page.tsx` |
| Kolom formulir dashboard | `src/lib/admin-config.ts` |

## Animasi yang dipakai

Semua animasi ada di `src/components/site/motion.tsx`, dan otomatis dimatikan untuk pengunjung yang menyalakan pengaturan "kurangi gerakan".

- Scroll halus (Lenis) dan garis progres di atas layar
- Batang bunga di sisi kiri yang tumbuh mengikuti scroll (layar lebar)
- Judul yang muncul kata demi kata, kelopak bunga yang berjatuhan, dan foto yang ikut bergerak saat scroll dan kursor
- Stiker "open for collab" yang berputar mengikuti scroll
- Teks berjalan yang makin cepat saat halaman di-scroll
- Ikon yang tergambar sendiri, kartu yang miring mengikuti kursor, dan tombol "magnet"
- Portofolio di beranda yang bergeser ke samping saat di-scroll ke bawah (layar lebar)
- Filter kategori dengan kartu yang berpindah halus, dan transisi antarhalaman

## Perintah

```bash
npm run dev    # mode pengembangan
npm run build  # cek dan bangun versi produksi
npm start      # jalankan hasil build
```
