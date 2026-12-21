import { RecommendationsGrid } from "@/components/site/grids";
import { PageHero } from "@/components/site/ui";
import { getRecommendations } from "@/lib/data";

export const revalidate = 60;
export const metadata = { title: "Rekomendasi" };

export default async function RecommendationsPage() {
  const items = await getRecommendations();
  return (
    <>
      <PageHero
        eyebrow="Rekomendasi"
        title="Yang aku pakai"
        italic="sehari-hari"
        intro="Barang dan aplikasi yang benar-benar aku pakai untuk kerja, kuliah, dan keseharian."
      />
      <section className="mx-auto max-w-6xl px-5 pb-10">
        <RecommendationsGrid items={items} />
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <p className="max-w-2xl rounded-2xl border border-dashed border-ink/30 bg-white p-5 text-sm text-ink-soft">
          Sebagian tautan di halaman ini adalah tautan afiliasi. Kalau kamu membeli lewat tautan tersebut,
          aku mendapat komisi kecil tanpa biaya tambahan untukmu. Terima kasih sudah mendukung!
        </p>
      </section>
    </>
  );
}
