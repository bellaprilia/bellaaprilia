import { PostsGrid } from "@/components/site/grids";
import { PageHero } from "@/components/site/ui";
import { getPosts } from "@/lib/data";

export const revalidate = 60;
export const metadata = { title: "Catatan" };

export default async function NotesPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero
        eyebrow="Catatan"
        title="Tulisan"
        italic="santai"
        intro="Cerita dan tips seputar kuliah, karier, AI, produktivitas, riset, juga pengingat ibadah."
      />
      <section className="mx-auto max-w-6xl px-5 pb-24">
        {posts.length ? <PostsGrid posts={posts} /> : <ComingSoon text="Tulisan pertama sedang disiapkan. Mampir lagi nanti, ya!" />}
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
