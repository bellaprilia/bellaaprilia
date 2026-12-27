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
        {items.length ? <ResourcesGrid items={items} /> : <ComingSoon text="Template dan panduan gratis sedang disiapkan. Mampir lagi nanti, ya!" />}
      </section>
    </>
  );
}

function ComingSoon({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[24px] border-[1.5px] border-dashed border-ink/30 bg-white px-6 py-16 text-center">
      <span className="font-hand text-[32px] leading-none text-rose">segera hadir</span>
      <p className="max-w-md text-ink-soft">{text}</p>
    </div>
  );
}
