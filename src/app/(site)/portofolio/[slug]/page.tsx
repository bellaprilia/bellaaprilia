import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/site/Markdown";
import { Reveal } from "@/components/site/motion";
import { Eyebrow } from "@/components/site/ui";
import { getPortfolio, getPortfolioItem } from "@/lib/data";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getPortfolio()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/portofolio/[slug]">) {
  const { slug } = await props.params;
  const item = await getPortfolioItem(slug);
  return { title: item?.title ?? "Portofolio" };
}

export default async function PortfolioDetail(props: PageProps<"/portofolio/[slug]">) {
  const { slug } = await props.params;
  const item = await getPortfolioItem(slug);
  if (!item) notFound();
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-14">
      <Reveal className="flex flex-col gap-4">
        <Link href="/portofolio" className="w-fit text-sm font-semibold text-rose no-underline">← Semua portofolio</Link>
        <Eyebrow>{item.category} · {item.year}</Eyebrow>
        <h1 className="font-serif text-[clamp(36px,5vw,60px)] font-normal leading-[1.08]">{item.title}</h1>
        {item.summary && <p className="text-lg text-ink-soft">{item.summary}</p>}
      </Reveal>
      {item.cover_url && (
        <Reveal delay={0.1} className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[20px] border-[1.5px] border-ink">
          <Image src={item.cover_url} alt="" fill sizes="768px" className="object-cover" />
        </Reveal>
      )}
      <Reveal delay={0.15} className="mt-10">
        <Markdown>{item.content ?? ""}</Markdown>
      </Reveal>
      {item.link_url && (
        <a href={item.link_url} target="_blank" rel="noreferrer" className="mt-10 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-cream no-underline">
          Lihat tautan ↗
        </a>
      )}
    </article>
  );
}
