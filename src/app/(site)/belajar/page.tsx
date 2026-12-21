import { ResourcesGrid } from "@/components/site/grids";
import { PageHero } from "@/components/site/ui";
import { getResources } from "@/lib/data";

export const revalidate = 60;
export const metadata = { title: "Pojok Belajar" };

export default async function LearnPage() {
  const items = await getResources();
  return (
    <>
      <PageHero
        eyebrow="Pojok Belajar · gratis"
        title="Ambil, pakai,"
        italic="bagikan."
        intro="Template, panduan, dan kumpulan prompt yang bisa langsung kamu pakai untuk kuliah dan kerja."
        note="semuanya gratis, ya!"
      />
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <ResourcesGrid items={items} />
      </section>
    </>
  );
}
