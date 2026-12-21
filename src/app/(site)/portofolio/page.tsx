import { PortfolioCard } from "@/components/site/cards";
import { Stagger, StaggerItem } from "@/components/site/motion";
import { PageHero } from "@/components/site/ui";
import { getPortfolio } from "@/lib/data";

export const revalidate = 60;
export const metadata = { title: "Portofolio" };

export default async function PortfolioPage() {
  const items = await getPortfolio();
  return (
    <>
      <PageHero
        eyebrow="Portofolio"
        title="Karya &"
        italic="kegiatan"
        intro="Riset, kegiatan berbagi, dan pekerjaan yang pernah aku kerjakan. Klik salah satu untuk melihat ceritanya."
      />
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <PortfolioCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
