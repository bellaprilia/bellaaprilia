// Pengaturan umum situs. Ubah teks, tautan, dan fitur di sini.

export const site = {
  name: "Bella Aprilia",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Catatan, template gratis, dan rekomendasi seputar kuliah, karier, AI, dan produktivitas dari Bella Aprilia.",
  location: "Bogor",
  email: "bellaapriliabella37@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/bellaprllia/",
    instagram: "https://www.instagram.com/", // ganti dengan akun Instagram Bella
    shopee: "https://collshp.com/bellanjabarengbella?share_channel_code=1", // Koleksiku "Bellanja" (affiliate Shopee)
  },
  cvUrl: "/cv-bella-aprilia.pdf", // taruh file CV di folder public dengan nama ini
};

// Nyalakan fitur yang masih disembunyikan dengan mengganti false → true
export const features = {
  toko: false, // halaman produk digital (jurnal Ramadhan, to-do list, doa, dll.)
};

export const navItems = [
  { href: "/tentang", label: "Tentang" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/catatan", label: "Catatan" },
  { href: "/belajar", label: "Pojok Belajar" },
  { href: "/rekomendasi", label: "Rekomendasi" },
  ...(features.toko ? [{ href: "/toko", label: "Toko" }] : []),
];

export const topics = [
  "Kuliah",
  "Karier",
  "AI",
  "Produktivitas",
  "Riset",
  "Ramadhan & Doa",
  "Rekomendasi",
];

export const postCategories = [
  "Kuliah & Karier",
  "AI & Produktivitas",
  "Riset",
  "Ramadhan & Doa",
];

export const recommendationCategories = [
  "Kerja & Kuliah",
  "Alat Tulis & Jurnal",
  "Aplikasi Favorit",
  "Sehari-hari",
];

export const resourceCategories = ["AI", "Produktivitas", "Riset", "Ibadah"];

export const portfolioCategories = ["Riset", "Pemateri", "Edukasi AI", "Desain & Konten", "Organisasi"];
