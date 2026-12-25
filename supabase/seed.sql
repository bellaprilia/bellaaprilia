-- Data contoh (opsional). Jalankan SETELAH schema.sql kalau ingin dashboard langsung berisi contoh.
-- Semua isi bisa diubah atau dihapus dari /admin.

insert into public.posts (slug, title, excerpt, category, cover_url, published, published_at, content) values
('kuliah-sambil-kerja-tanpa-mengorbankan-ipk', 'Kuliah sambil kerja tanpa mengorbankan IPK', 'Beberapa kebiasaan kecil yang membantuku membagi waktu antara pekerjaan dan perkuliahan.', 'Kuliah & Karier', null, true, '2026-12-18T08:00:00Z', 'Kuliah sambil bekerja sering terdengar melelahkan. Kenyataannya memang tidak mudah, tapi bukan berarti tidak mungkin.

## 1. Rencanakan minggu, bukan hanya hari

Setiap Minggu malam, aku menuliskan tenggat tugas, jadwal kuliah, dan pekerjaan kantor dalam satu tempat. Dengan begitu, aku tahu hari mana yang padat dan hari mana yang bisa dipakai mencicil tugas.

## 2. Manfaatkan waktu-waktu pendek

Perjalanan, jam istirahat, atau 20 menit sebelum kelas bisa dipakai untuk membaca materi atau merapikan catatan.

## 3. Komunikasikan sejak awal

Sampaikan ke atasan dan dosen kalau ada jadwal yang bentrok. Biasanya mereka lebih mudah memahami kalau diberi tahu lebih awal.

> Pelan-pelan, asal konsisten.

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*'),
('cara-memakai-gemini-untuk-tugas-kuliah', 'Cara memakai Gemini untuk tugas kuliah (dengan etis)', 'AI bisa jadi teman belajar yang baik, asal dipakai untuk memahami, bukan menggantikan proses berpikir.', 'AI & Produktivitas', null, true, '2026-12-12T08:00:00Z', 'AI seperti Gemini bisa sangat membantu, asalkan kita tetap memegang kendali atas tulisan dan pemikiran kita sendiri.

## Yang boleh dicoba

- Minta penjelasan ulang konsep yang sulit dengan bahasa sederhana
- Minta daftar pertanyaan latihan dari materi kuliah
- Minta saran struktur tulisan, lalu isi dengan pemikiranmu sendiri

## Yang sebaiknya dihindari

- Menyalin jawaban AI mentah-mentah
- Memakai sumber atau kutipan dari AI tanpa mengecek keasliannya

Jangan lupa cantumkan penggunaan AI kalau dosen atau jurnal memintanya.

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*'),
('pengalaman-pertama-mengolah-data-sem-pls', 'Pengalaman pertama mengolah data dengan SEM-PLS', 'Catatan untuk teman-teman yang baru pertama kali bertemu SmartPLS saat mengerjakan skripsi.', 'Riset', null, true, '2026-12-05T08:00:00Z', 'SEM-PLS awalnya terlihat menakutkan karena banyak istilah baru. Setelah dijalani, ternyata bisa dipahami langkah demi langkah.

## Urutan yang membantuku

1. Pastikan model penelitian sudah jelas di atas kertas
2. Uji model pengukuran: validitas dan reliabilitas
3. Baru uji model struktural: hubungan antarvariabel

## Tips kecil

Simpan setiap hasil olahan dengan nama file yang rapi. Nanti saat menulis bab hasil, kamu akan berterima kasih pada dirimu sendiri.

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*'),
('doa-pendek-sebelum-belajar', 'Doa pendek sebelum belajar dan bekerja', 'Pengingat kecil untuk memulai hari dengan niat yang baik.', 'Ramadhan & Doa', null, true, '2026-11-28T08:00:00Z', 'Memulai sesuatu dengan doa membuat hati lebih tenang.

## Doa memohon tambahan ilmu

*Rabbi zidni ''ilma, warzuqni fahma.*

"Ya Tuhanku, tambahkanlah ilmuku dan berilah aku pemahaman."

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*');

insert into public.portfolio (slug, title, category, year, summary, content, cover_url, link_url, sort_order, published) values
('aksesibilitas-transjabodetabek', 'Aksesibilitas layanan Transjabodetabek Bogor–Blok M', 'Riset', '2026', 'Penelitian kuantitatif dengan 115 responden. Artikelnya sudah dikirim ke jurnal terakreditasi SINTA 2.', 'Penelitian ini melihat bagaimana pengguna menilai aksesibilitas layanan Transjabodetabek rute Bogor–Blok M.

- **Metode:** survei 115 responden, dianalisis dengan SEM-PLS (SmartPLS)
- **Data pendukung:** wawancara 6 informan dan data layanan dari PPID Dinas Perhubungan Provinsi DKI Jakarta
- **Status:** artikel sudah dikirim ke Journal Public Policy (SINTA 2)', null, null, 1, true),
('pemateri-peran-ai-dalam-manajemen', 'Peran AI dalam Manajemen', 'Pemateri', '2026', 'Berbagi tentang pemanfaatan AI di acara Upgrading Prodi Agribisnis Universitas Djuanda.', 'Menjadi pemateri kedua di acara Upgrading Prodi Agribisnis Universitas Djuanda dengan tema *Mewujudkan Organisasi yang Solid dengan Kepemimpinan dan Manajemen yang Adaptif*.', null, null, 2, true),
('google-student-ambassador', 'Google Student Ambassador', 'Edukasi AI', '2026', '8 workshop dan sharing session AI, 20+ konten edukasi dengan lebih dari 92 ribu views.', '- Terpilih dari 81.000 mahasiswa secara nasional
- Menyelenggarakan 8 kegiatan edukatif dengan 250+ peserta
- Memproduksi 20+ konten edukasi AI: 92.000+ views dan 2.300+ interaksi
- Meraih badge Excellence dan On-Campus Event Host', null, null, 3, true),
('pendampingan-akreditasi', 'Pendampingan akreditasi 4 program studi', 'Organisasi', '2025', 'Mengelola data dan dokumen akreditasi hingga meraih 3 peringkat Unggul dan 1 Baik Sekali.', 'Ikut mempersiapkan data, dokumen, dan koordinasi mahasiswa serta alumni untuk akreditasi Program Studi Agroteknologi, Agribisnis, Peternakan, dan Akuakultur.', null, null, 4, true),
('desain-e-flyer-dan-konten', 'Desain e-flyer dan konten media sosial', 'Desain & Konten', '2024', 'Membuat materi publikasi dan konten media sosial dengan Canva.', 'Contoh karya desain bisa ditambahkan di sini lewat dashboard admin.', null, null, 5, true);

insert into public.resources (title, description, category, url, cta, sort_order, published) values
('Kumpulan prompt AI untuk kuliah', 'Prompt siap pakai untuk merangkum, mencari ide, dan merapikan tulisan.', 'AI', '#', 'Buka', 1, true),
('Template to-do list harian', 'Satu halaman sederhana untuk menyusun prioritas setiap hari.', 'Produktivitas', '#', 'Unduh', 2, true),
('Panduan singkat SEM-PLS', 'Langkah dasar mengolah data skripsi dengan SmartPLS untuk pemula.', 'Riset', '#', 'Baca', 3, true),
('Kartu doa harian', 'Doa-doa pendek untuk menemani belajar dan bekerja.', 'Ibadah', '#', 'Unduh', 4, true);

insert into public.recommendations (name, category, description, image_url, affiliate_url, platform, price_label, sort_order, published) values
('Contoh: Laptop stand lipat', 'Kerja & Kuliah', 'Bikin posisi layar lebih nyaman saat mengetik berjam-jam.', null, '#', 'Shopee', '± Rp100 ribuan', 1, true),
('Contoh: Planner mingguan', 'Alat Tulis & Jurnal', 'Tempat menulis rencana seminggu dalam satu halaman.', null, '#', 'Shopee', '± Rp50 ribuan', 2, true),
('Contoh: Aplikasi catatan', 'Aplikasi Favorit', 'Menyimpan ide, tugas, dan catatan kuliah di satu tempat.', null, '#', 'Gratis', null, 3, true),
('Contoh: Botol minum 1 liter', 'Sehari-hari', 'Pengingat untuk tetap minum air di sela kesibukan.', null, '#', 'TikTok Shop', '± Rp70 ribuan', 4, true),
('Contoh: Pulpen gel warna pastel', 'Alat Tulis & Jurnal', 'Membuat catatan lebih rapi dan menyenangkan dibaca ulang.', null, '#', 'Shopee', '± Rp30 ribuan', 5, true),
('Contoh: Mouse nirkabel senyap', 'Kerja & Kuliah', 'Klik tanpa suara, cocok untuk kerja di ruangan bersama.', null, '#', 'Tokopedia', '± Rp80 ribuan', 6, true);


insert into public.books (title, author, review, rating, link_url, sort_order, published) values
('Contoh: Judul Buku Pertama', 'Nama Penulis', 'Contoh review singkat. Ganti dengan kesanmu sendiri lewat dashboard.', 9, null, 1, true),
('Contoh: Judul Buku Kedua', 'Nama Penulis', 'Satu atau dua kalimat saja sudah cukup.', 8, null, 2, true),
('Contoh: Judul Buku Ketiga', 'Nama Penulis', 'Ceritakan bagian yang paling kamu suka.', 10, null, 3, true);
