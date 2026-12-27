// Pengambil data untuk halaman publik.
// Data contoh hanya dipakai kalau Supabase belum terhubung atau tabelnya gagal dibaca.
import { dummyBooks, dummyPortfolio, dummyPosts, dummyRecommendations, dummyResources } from "./dummy";
import { publicClient } from "./supabase/public";
import type { Book, PortfolioItem, Post, Recommendation, Resource } from "./types";

async function fromTable<T>(
  table: string,
  fallback: T[],
  order: { column: string; ascending: boolean },
): Promise<T[]> {
  const sb = publicClient();
  if (!sb) return fallback;
  const { data, error } = await sb
    .from(table)
    .select("*")
    .eq("published", true)
    .order(order.column, { ascending: order.ascending });
  if (error) {
    console.warn(`[data] gagal membaca tabel ${table}:`, error.message);
    return fallback;
  }
  // Supabase sudah terhubung: tampilkan apa adanya, termasuk kalau kosong (bagian itu akan disembunyikan)
  return data as T[];
}

export const getPosts = () =>
  fromTable<Post>("posts", dummyPosts, { column: "published_at", ascending: false });

export async function getPost(slug: string) {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export const getPortfolio = () =>
  fromTable<PortfolioItem>("portfolio", dummyPortfolio, { column: "sort_order", ascending: true });

export async function getPortfolioItem(slug: string) {
  const items = await getPortfolio();
  return items.find((p) => p.slug === slug) ?? null;
}

export const getResources = () =>
  fromTable<Resource>("resources", dummyResources, { column: "sort_order", ascending: true });

export const getRecommendations = () =>
  fromTable<Recommendation>("recommendations", dummyRecommendations, {
    column: "sort_order",
    ascending: true,
  });

export const getBooks = () =>
  fromTable<Book>("books", dummyBooks, { column: "sort_order", ascending: true });

/** Menu yang disembunyikan karena isinya masih kosong */
export async function getHiddenNav() {
  const [posts, resources] = await Promise.all([getPosts(), getResources()]);
  const hidden: string[] = [];
  if (!posts.length) hidden.push("/catatan");
  if (!resources.length) hidden.push("/belajar");
  return hidden;
}

export { formatDate } from "./format";
