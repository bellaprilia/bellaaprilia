import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/site/cards";
import { Markdown } from "@/components/site/Markdown";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { Tag } from "@/components/site/ui";
import { formatDate, getPost, getPosts } from "@/lib/data";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/catatan/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  return { title: post?.title ?? "Catatan", description: post?.excerpt ?? undefined };
}

export default async function PostPage(props: PageProps<"/catatan/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();
  const others = (await getPosts()).filter((p) => p.slug !== slug).slice(0, 3);
  const minutes = Math.max(1, Math.round((post.content ?? "").split(/\s+/).length / 200));

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-14">
        <Reveal className="flex flex-col gap-4">
          <Link href="/catatan" className="w-fit text-sm font-semibold text-rose no-underline">← Semua catatan</Link>
          <div className="flex flex-wrap items-center gap-3">
            <Tag>{post.category}</Tag>
            <span className="font-mono text-xs text-muted">{formatDate(post.published_at)} · {minutes} menit baca</span>
          </div>
          <h1 className="font-serif text-[clamp(36px,5.4vw,62px)] font-normal leading-[1.08]">{post.title}</h1>
          {post.excerpt && <p className="text-xl text-ink-soft">{post.excerpt}</p>}
        </Reveal>
        {post.cover_url && (
          <Reveal delay={0.1} className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[20px] border-[1.5px] border-ink">
            <Image src={post.cover_url} alt="" fill sizes="768px" className="object-cover" priority />
          </Reveal>
        )}
        <Reveal delay={0.15} className="mt-10">
          <Markdown>{post.content ?? ""}</Markdown>
        </Reveal>
      </article>
      {others.length > 0 && (
        <section className="border-t-[1.5px] border-ink bg-sage-soft">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-serif text-3xl">Baca juga</h2>
            <Stagger className="mt-8 grid gap-6 md:grid-cols-3">
              {others.map((p) => (
                <StaggerItem key={p.id}><PostCard post={p} /></StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
