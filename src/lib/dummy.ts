// Data contoh. Dipakai selama Supabase belum dihubungkan (atau tabelnya masih kosong).
// Setelah Supabase aktif, semua isi diatur dari dashboard /admin.
import type { Book, PortfolioItem, Post, Recommendation, Resource } from "./types";

export const dummyPosts: Post[] = [
  {
    id: "p1",
    slug: "kuliah-sambil-kerja-tanpa-mengorbankan-ipk",
    title: "Kuliah sambil kerja tanpa mengorbankan IPK",
    excerpt:
      "Beberapa kebiasaan kecil yang membantuku membagi waktu antara pekerjaan dan perkuliahan.",
    category: "Kuliah & Karier",
    cover_url: null,
    published: true,
    published_at: "2026-12-18T08:00:00Z",
    content: `Kuliah sambil bekerja sering terdengar melelahkan. Kenyataannya memang tidak mudah, tapi bukan berarti tidak mungkin.

## 1. Rencanakan minggu, bukan hanya hari

Setiap Minggu malam, aku menuliskan tenggat tugas, jadwal kuliah, dan pekerjaan kantor dalam satu tempat. Dengan begitu, aku tahu hari mana yang padat dan hari mana yang bisa dipakai mencicil tugas.

## 2. Manfaatkan waktu-waktu pendek

Perjalanan, jam istirahat, atau 20 menit sebelum kelas bisa dipakai untuk membaca materi atau merapikan catatan.

## 3. Komunikasikan sejak awal

Sampaikan ke atasan dan dosen kalau ada jadwal yang bentrok. Biasanya mereka lebih mudah memahami kalau diberi tahu lebih awal.

> Pelan-pelan, asal konsisten.

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*`,
  },
  {
    id: "p2",
    slug: "cara-memakai-gemini-untuk-tugas-kuliah",
    title: "Cara memakai Gemini untuk tugas kuliah (dengan etis)",
    excerpt:
      "AI bisa jadi teman belajar yang baik, asal dipakai untuk memahami, bukan menggantikan proses berpikir.",
    category: "AI & Produktivitas",
    cover_url: null,
    published: true,
    published_at: "2026-12-12T08:00:00Z",
    content: `AI seperti Gemini bisa sangat membantu, asalkan kita tetap memegang kendali atas tulisan dan pemikiran kita sendiri.

## Yang boleh dicoba

- Minta penjelasan ulang konsep yang sulit dengan bahasa sederhana
- Minta daftar pertanyaan latihan dari materi kuliah
- Minta saran struktur tulisan, lalu isi dengan pemikiranmu sendiri

## Yang sebaiknya dihindari

- Menyalin jawaban AI mentah-mentah
- Memakai sumber atau kutipan dari AI tanpa mengecek keasliannya

Jangan lupa cantumkan penggunaan AI kalau dosen atau jurnal memintanya.

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*`,
  },
  {
    id: "p3",
    slug: "pengalaman-pertama-mengolah-data-sem-pls",
    title: "Pengalaman pertama mengolah data dengan SEM-PLS",
    excerpt:
      "Catatan untuk teman-teman yang baru pertama kali bertemu SmartPLS saat mengerjakan skripsi.",
    category: "Riset",
    cover_url: null,
    published: true,
    published_at: "2026-12-05T08:00:00Z",
    content: `SEM-PLS awalnya terlihat menakutkan karena banyak istilah baru. Setelah dijalani, ternyata bisa dipahami langkah demi langkah.

## Urutan yang membantuku

1. Pastikan model penelitian sudah jelas di atas kertas
2. Uji model pengukuran: validitas dan reliabilitas
3. Baru uji model struktural: hubungan antarvariabel

## Tips kecil

Simpan setiap hasil olahan dengan nama file yang rapi. Nanti saat menulis bab hasil, kamu akan berterima kasih pada dirimu sendiri.

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*`,
  },
  {
    id: "p4",
    slug: "doa-pendek-sebelum-belajar",
    title: "Doa pendek sebelum belajar dan bekerja",
    excerpt: "Pengingat kecil untuk memulai hari dengan niat yang baik.",
    category: "Ramadhan & Doa",
    cover_url: null,
    published: true,
    published_at: "2026-11-28T08:00:00Z",
    content: `Memulai sesuatu dengan doa membuat hati lebih tenang.

## Doa memohon tambahan ilmu

*Rabbi zidni 'ilma, warzuqni fahma.*

"Ya Tuhanku, tambahkanlah ilmuku dan berilah aku pemahaman."

*Ini contoh tulisan. Ubah atau hapus lewat dashboard admin.*`,
  },
];

export const dummyPortfolio: PortfolioItem[] = [
  {
    id: "w1",
    slug: "aksesibilitas-transjabodetabek",
    title: "Aksesibilitas layanan Transjabodetabek Bogor–Blok M",
    category: "Riset",
    year: "2026",
    summary:
      "Penelitian kuantitatif dengan 115 responden. Artikelnya sudah dikirim ke jurnal terakreditasi SINTA 2.",
    content: `Penelitian ini melihat bagaimana pengguna menilai aksesibilitas layanan Transjabodetabek rute Bogor–Blok M.

- **Metode:** survei 115 responden, dianalisis dengan SEM-PLS (SmartPLS)
- **Data pendukung:** wawancara 6 informan dan data layanan dari PPID Dinas Perhubungan Provinsi DKI Jakarta
- **Status:** artikel sudah dikirim ke Journal Public Policy (SINTA 2)`,
    cover_url: null,
    link_url: null,
    sort_order: 1,
    published: true,
  },
  {
    id: "w2",
    slug: "pemateri-peran-ai-dalam-manajemen",
    title: "Peran AI dalam Manajemen",
    category: "Pemateri",
    year: "2026",
    summary:
      "Berbagi tentang pemanfaatan AI di acara Upgrading Prodi Agribisnis Universitas Djuanda.",
    content: `Menjadi pemateri kedua di acara Upgrading Prodi Agribisnis Universitas Djuanda dengan tema *Mewujudkan Organisasi yang Solid dengan Kepemimpinan dan Manajemen yang Adaptif*.`,
    cover_url: null,
    link_url: null,
    sort_order: 2,
    published: true,
  },
  {
    id: "w3",
    slug: "google-student-ambassador",
    title: "Google Student Ambassador",
    category: "Edukasi AI",
    year: "2026",
    summary:
      "8 workshop dan sharing session AI, 20+ konten edukasi dengan lebih dari 92 ribu views.",
    content: `- Terpilih dari 81.000 mahasiswa secara nasional
- Menyelenggarakan 8 kegiatan edukatif dengan 250+ peserta
- Memproduksi 20+ konten edukasi AI: 92.000+ views dan 2.300+ interaksi
- Meraih badge Excellence dan On-Campus Event Host`,
    cover_url: null,
    link_url: null,
    sort_order: 3,
    published: true,
  },
  {
    id: "w4",
    slug: "pendampingan-akreditasi",
    title: "Pendampingan akreditasi 4 program studi",
    category: "Organisasi",
    year: "2025",
    summary:
      "Mengelola data dan dokumen akreditasi hingga meraih 3 peringkat Unggul dan 1 Baik Sekali.",
    content: `Ikut mempersiapkan data, dokumen, dan koordinasi mahasiswa serta alumni untuk akreditasi Program Studi Agroteknologi, Agribisnis, Peternakan, dan Akuakultur.`,
    cover_url: null,
    link_url: null,
    sort_order: 4,
    published: true,
  },
  {
    id: "w5",
    slug: "instagram-fakultas-pertanian",
    title: "Pengelola Instagram Fakultas Pertanian UNIDA",
    category: "Desain & Konten",
    year: "Berjalan",
    summary:
      "Menghidupkan kembali akun @faperta_unida_bogor yang sebelumnya tidak aktif hingga mencapai 1.300+ followers, lengkap dengan carousel buatanku sendiri.",
    content: `Akun Instagram **@faperta_unida_bogor** awalnya tidak aktif. Sejak aku pegang, pengikutnya mencapai **1.300+ followers**, dan semua carousel hijaunya aku desain sendiri dengan Canva.`,
    cover_url: "/images/portfolio/instagram-faperta.jpg",
    link_url: "https://www.instagram.com/faperta_unida_bogor/",
    sort_order: 2,
    published: true,
  },
];

export const dummyResources: Resource[] = [
  {
    id: "r1",
    title: "Kumpulan prompt AI untuk kuliah",
    description: "Prompt siap pakai untuk merangkum, mencari ide, dan merapikan tulisan.",
    category: "AI",
    url: "#",
    cta: "Buka",
    sort_order: 1,
    published: true,
  },
  {
    id: "r2",
    title: "Template to-do list harian",
    description: "Satu halaman sederhana untuk menyusun prioritas setiap hari.",
    category: "Produktivitas",
    url: "#",
    cta: "Unduh",
    sort_order: 2,
    published: true,
  },
  {
    id: "r3",
    title: "Panduan singkat SEM-PLS",
    description: "Langkah dasar mengolah data skripsi dengan SmartPLS untuk pemula.",
    category: "Riset",
    url: "#",
    cta: "Baca",
    sort_order: 3,
    published: true,
  },
  {
    id: "r4",
    title: "Kartu doa harian",
    description: "Doa-doa pendek untuk menemani belajar dan bekerja.",
    category: "Ibadah",
    url: "#",
    cta: "Unduh",
    sort_order: 4,
    published: true,
  },
];

export const dummyRecommendations: Recommendation[] = [
  {
    id: "a1",
    name: "Contoh: Laptop stand lipat",
    category: "Kerja & Kuliah",
    description: "Bikin posisi layar lebih nyaman saat mengetik berjam-jam.",
    image_url: null,
    affiliate_url: "#",
    platform: "Shopee",
    price_label: "± Rp100 ribuan",
    sort_order: 1,
    published: true,
  },
  {
    id: "a2",
    name: "Contoh: Planner mingguan",
    category: "Alat Tulis & Jurnal",
    description: "Tempat menulis rencana seminggu dalam satu halaman.",
    image_url: null,
    affiliate_url: "#",
    platform: "Shopee",
    price_label: "± Rp50 ribuan",
    sort_order: 2,
    published: true,
  },
  {
    id: "a3",
    name: "Contoh: Aplikasi catatan",
    category: "Aplikasi Favorit",
    description: "Menyimpan ide, tugas, dan catatan kuliah di satu tempat.",
    image_url: null,
    affiliate_url: "#",
    platform: "Gratis",
    price_label: null,
    sort_order: 3,
    published: true,
  },
  {
    id: "a4",
    name: "Contoh: Botol minum 1 liter",
    category: "Sehari-hari",
    description: "Pengingat untuk tetap minum air di sela kesibukan.",
    image_url: null,
    affiliate_url: "#",
    platform: "TikTok Shop",
    price_label: "± Rp70 ribuan",
    sort_order: 4,
    published: true,
  },
  {
    id: "a5",
    name: "Contoh: Pulpen gel warna pastel",
    category: "Alat Tulis & Jurnal",
    description: "Membuat catatan lebih rapi dan menyenangkan dibaca ulang.",
    image_url: null,
    affiliate_url: "#",
    platform: "Shopee",
    price_label: "± Rp30 ribuan",
    sort_order: 5,
    published: true,
  },
  {
    id: "a6",
    name: "Contoh: Mouse nirkabel senyap",
    category: "Kerja & Kuliah",
    description: "Klik tanpa suara, cocok untuk kerja di ruangan bersama.",
    image_url: null,
    affiliate_url: "#",
    platform: "Tokopedia",
    price_label: "± Rp80 ribuan",
    sort_order: 6,
    published: true,
  },
];

export const dummyBooks: Book[] = [
  {
    id: "b1",
    title: "Contoh: Judul Buku Pertama",
    author: "Nama Penulis",
    cover_url: null,
    review: "Contoh review singkat. Ganti dengan kesanmu sendiri lewat dashboard.",
    rating: 9,
    link_url: null,
    sort_order: 1,
    published: true,
  },
  {
    id: "b2",
    title: "Contoh: Judul Buku Kedua",
    author: "Nama Penulis",
    cover_url: null,
    review: "Satu atau dua kalimat saja sudah cukup.",
    rating: 8,
    link_url: null,
    sort_order: 2,
    published: true,
  },
  {
    id: "b3",
    title: "Contoh: Judul Buku Ketiga",
    author: "Nama Penulis",
    cover_url: null,
    review: "Ceritakan bagian yang paling kamu suka.",
    rating: 10,
    link_url: null,
    sort_order: 3,
    published: true,
  },
];
