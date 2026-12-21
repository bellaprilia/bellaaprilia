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
        <PostsGrid posts={posts} />
      </section>
    </>
  );
}
