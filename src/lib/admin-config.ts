// Daftar isi yang bisa dikelola dari dashboard /admin, beserta kolom-kolom formulirnya.
import {
  portfolioCategories,
  postCategories,
  recommendationCategories,
  resourceCategories,
} from "./site";

export type FieldType = "text" | "slug" | "textarea" | "markdown" | "select" | "url" | "image" | "boolean" | "number" | "datetime" | "rating";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  help?: string;
  placeholder?: string;
};

export type Collection = {
  key: string; // dipakai di URL /admin/<key>
  table: string;
  label: string;
  singular: string;
  titleField: string;
  subtitleField?: string;
  order: { column: string; ascending: boolean };
  fields: Field[];
  publicPath?: (row: Record<string, unknown>) => string;
};

export const collections: Collection[] = [
  {
    key: "catatan",
    table: "posts",
    label: "Catatan",
    singular: "catatan",
    titleField: "title",
    subtitleField: "category",
    order: { column: "published_at", ascending: false },
    publicPath: (r) => `/catatan/${r.slug}`,
    fields: [
      { name: "title", label: "Judul", type: "text", required: true },
      { name: "slug", label: "Alamat (slug)", type: "slug", help: "Terisi otomatis dari judul. Dipakai di alamat: /catatan/slug" },
      { name: "category", label: "Kategori", type: "select", options: postCategories },
      { name: "excerpt", label: "Ringkasan singkat", type: "textarea", help: "1–2 kalimat yang tampil di kartu." },
      { name: "cover_url", label: "Gambar sampul", type: "image" },
      { name: "content", label: "Isi tulisan", type: "markdown", help: "Gunakan ## untuk subjudul, - untuk daftar, > untuk kutipan." },
      { name: "published_at", label: "Tanggal terbit", type: "datetime" },
      { name: "published", label: "Terbitkan", type: "boolean", help: "Matikan untuk menyimpan sebagai draf." },
    ],
  },
  {
    key: "portofolio",
    table: "portfolio",
    label: "Portofolio",
    singular: "karya",
    titleField: "title",
    subtitleField: "category",
    order: { column: "sort_order", ascending: true },
    publicPath: (r) => `/portofolio/${r.slug}`,
    fields: [
      { name: "title", label: "Judul", type: "text", required: true },
      { name: "slug", label: "Alamat (slug)", type: "slug" },
      { name: "category", label: "Kategori", type: "select", options: portfolioCategories },
      { name: "year", label: "Tahun", type: "text", placeholder: "2026" },
      { name: "summary", label: "Ringkasan", type: "textarea" },
      { name: "cover_url", label: "Gambar", type: "image" },
      { name: "content", label: "Cerita lengkap", type: "markdown" },
      { name: "link_url", label: "Tautan (opsional)", type: "url" },
      { name: "sort_order", label: "Urutan", type: "number", help: "Angka kecil tampil lebih dulu." },
      { name: "published", label: "Tampilkan", type: "boolean" },
    ],
  },
  {
    key: "rekomendasi",
    table: "recommendations",
    label: "Rekomendasi",
    singular: "rekomendasi",
    titleField: "name",
    subtitleField: "platform",
    order: { column: "sort_order", ascending: true },
    publicPath: () => "/rekomendasi",
    fields: [
      { name: "name", label: "Nama produk", type: "text", required: true },
      { name: "category", label: "Kategori", type: "select", options: recommendationCategories },
      { name: "description", label: "Kenapa aku suka", type: "textarea" },
      { name: "image_url", label: "Foto produk", type: "image" },
      { name: "affiliate_url", label: "Link affiliate", type: "url", required: true },
      { name: "platform", label: "Platform", type: "text", placeholder: "Shopee, TikTok Shop, Tokopedia..." },
      { name: "price_label", label: "Kisaran harga", type: "text", placeholder: "± Rp50 ribuan" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "published", label: "Tampilkan", type: "boolean" },
    ],
  },
  {
    key: "buku",
    table: "books",
    label: "Rak Buku",
    singular: "buku",
    titleField: "title",
    subtitleField: "author",
    order: { column: "sort_order", ascending: true },
    publicPath: () => "/rekomendasi#buku",
    fields: [
      { name: "title", label: "Judul buku", type: "text", required: true },
      { name: "author", label: "Penulis", type: "text" },
      { name: "cover_url", label: "Sampul buku", type: "image", help: "Kalau kosong, sampul dibuat otomatis dari judul." },
      { name: "rating", label: "Rating", type: "rating", help: "Klik tulip untuk memberi nilai 1–10." },
      { name: "review", label: "Review singkat", type: "textarea", help: "Cukup 1–2 kalimat." },
      { name: "link_url", label: "Link buku / affiliate (opsional)", type: "url" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "published", label: "Tampilkan", type: "boolean" },
    ],
  },
  {
    key: "belajar",
    table: "resources",
    label: "Pojok Belajar",
    singular: "materi",
    titleField: "title",
    subtitleField: "category",
    order: { column: "sort_order", ascending: true },
    publicPath: () => "/belajar",
    fields: [
      { name: "title", label: "Judul", type: "text", required: true },
      { name: "category", label: "Kategori", type: "select", options: resourceCategories },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "url", label: "Tautan materi", type: "url", help: "Link Google Drive, Canva, atau file yang sudah diunggah." },
      { name: "cta", label: "Teks tombol", type: "text", placeholder: "Unduh / Buka / Baca" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "published", label: "Tampilkan", type: "boolean" },
    ],
  },
];

export function getCollection(key: string) {
  return collections.find((c) => c.key === key) ?? null;
}
