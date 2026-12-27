import { RecommendationsGrid } from "@/components/site/grids";
import { PageHero } from "@/components/site/ui";
import { BookCard } from "@/components/site/books";
import { ShopeeBanner } from "@/components/site/ShopeeBanner";
import { Stagger, StaggerItem } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/ui";
import { getBooks, getRecommendations } from "@/lib/data";

export const revalidate = 60;
export const metadata = { title: "Rekomendasi" };

export default async function RecommendationsPage() {
  const [items, books] = await Promise.all([getRecommendations(), getBooks()]);
  return (
    <>
      <PageHero
        eyebrow="Rekomendasi"
        title="Yang aku pakai"
        italic="sehari-hari"
        intro="Barang dan aplikasi yang benar-benar aku pakai untuk kerja, kuliah, dan keseharian."
      />
      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="mb-10">
          <ShopeeBanner />
        </div>
        <RecommendationsGrid items={items} />
      </section>
      <section id="buku" className="scroll-mt-24 border-y-[1.5px] border-ink bg-[#FBF1F3]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Rak Buku" title="Buku yang aku" italic="rekomendasikan" />
          <Stagger className="mt-8 grid gap-5 lg:grid-cols-2">
            {books.map((b, i) => (
              <StaggerItem key={b.id}><BookCard book={b} index={i} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="max-w-2xl rounded-2xl border border-dashed border-ink/30 bg-white p-5 text-sm text-ink-soft">
          Sebagian tautan di halaman ini adalah tautan afiliasi. Kalau kamu membeli lewat tautan tersebut,
          aku mendapat komisi kecil tanpa biaya tambahan untukmu. Terima kasih sudah mendukung!
        </p>
      </section>
    </>
  );
}
