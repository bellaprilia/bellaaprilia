import Link from "next/link";
import { PostCard, RecommendationCard, ResourceCard } from "@/components/site/cards";
import { Hero } from "@/components/site/Hero";
import { HorizontalPortfolio } from "@/components/site/HorizontalPortfolio";
import { DrawIcon, Lotus, Tulip, type IconName } from "@/components/site/icons";
import { CountUp, Magnetic, Parallax, Reveal, Stagger, StaggerItem, TiltCard, VelocityMarquee } from "@/components/site/motion";
import { Eyebrow, SectionHeading } from "@/components/site/ui";
import { getBooks, getPortfolio, getPosts, getRecommendations, getResources } from "@/lib/data";
import { BookCard } from "@/components/site/books";
import { ShopeeBanner } from "@/components/site/ShopeeBanner";
import { site, topics } from "@/lib/site";

export const revalidate = 60;

const explore: { href: string; icon: IconName; title: string; text: string; tint: string }[] = [
  { href: "/portofolio", icon: "portfolio", title: "Portofolio", text: "Riset, kegiatan, dan karya yang pernah aku kerjakan.", tint: "bg-white" },
  { href: "/catatan", icon: "notes", title: "Catatan", text: "Tulisan santai soal kuliah, karier, dan AI.", tint: "bg-white" },
  { href: "/belajar", icon: "book", title: "Pojok Belajar", text: "Template dan panduan gratis, tinggal unduh.", tint: "bg-white" },
  { href: "/rekomendasi", icon: "bag", title: "Rekomendasi", text: "Barang dan aplikasi yang aku pakai sendiri.", tint: "bg-blush" },
];

export default async function HomePage() {
  const [posts, portfolio, resources, recommendations, books] = await Promise.all([
    getPosts(),
    getPortfolio(),
    getResources(),
    getRecommendations(),
    getBooks(),
  ]);

  const exploreItems = explore.filter((e) =>
    e.href === "/catatan" ? posts.length > 0 : e.href === "/belajar" ? resources.length > 0 : true,
  );
  const exploreCols = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"][exploreItems.length];

  return (
    <>
      <Hero />

      <div className="overflow-hidden py-3">
        <div className="-rotate-1 scale-[1.02] bg-ink py-3.5 font-mono text-sm uppercase tracking-[0.16em] text-[#FFF3F5]">
          <VelocityMarquee items={topics} />
        </div>
      </div>

      {/* Tentang singkat */}
      <section id="tentang" className="relative mt-6 overflow-hidden bg-blush">
        <Parallax speed={0.3} className="pointer-events-none absolute -right-10 top-10 opacity-60">
          <Lotus className="h-auto w-56" color="#E3A3B1" fill="#FFF3F5" />
        </Parallax>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-5 py-24">
          <Reveal className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            <Eyebrow>Tentang Bella</Eyebrow>
            <h2 className="font-serif text-[clamp(32px,4.2vw,50px)] font-normal leading-[1.1]">
              Kuliah sambil kerja, dan senang <em className="text-rose">berbagi</em>.
            </h2>
            <p className="max-w-xl text-ink-soft">
              Aku mahasiswa Administrasi Publik di Universitas Djuanda, Bogor, yang juga bekerja di
              lingkungan kampus sejak 2022. Di sela itu, aku suka belajar hal baru, terutama soal AI dan
              cara bekerja yang lebih rapi, lalu membagikannya ke teman-teman.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href={site.cvUrl} download="CV Bella Aprilia.pdf" className="rounded-full bg-ink px-5 py-2.5 font-semibold text-cream no-underline transition-transform hover:-translate-y-0.5">
                Unduh CV
              </a>
              <Link href="/tentang" className="group w-fit px-2 py-2 font-semibold text-rose no-underline">
                Cerita lengkapnya <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
          <Stagger className="grid min-w-0 flex-[1_1_340px] grid-cols-2 gap-4">
            <StaggerItem>
              <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-5">
                <div className="font-serif text-[44px] leading-none"><CountUp to={250} suffix="+" /></div>
                <div className="mt-1 text-sm text-ink-soft">peserta workshop AI</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border-[1.5px] border-ink bg-cream p-5">
                <div className="font-serif text-[44px] leading-none"><CountUp to={92} suffix="K+" /></div>
                <div className="mt-1 text-sm text-ink-soft">views konten edukasi AI</div>
              </div>
            </StaggerItem>
            <StaggerItem className="col-span-2">
              <div className="flex items-center justify-between gap-4 rounded-2xl border-[1.5px] border-ink bg-cream p-5">
                <div>
                  <div className="font-hand text-[32px] leading-tight text-rose">Mahasiswa Teladan</div>
                  <div className="text-sm text-ink-soft">Chancellor Award Universitas Djuanda · Google Student Ambassador 2026</div>
                </div>
                <DrawIcon name="flower" size={52} />
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Jelajahi */}
      <section id="jelajahi" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
        <SectionHeading eyebrow="Jelajahi" title="Mau mulai dari" italic="mana" after="?" />
        <Stagger className={`mt-10 grid gap-5 sm:grid-cols-2 ${exploreCols}`}>
          {exploreItems.map((e) => (
            <StaggerItem key={e.href}>
              <TiltCard className="h-full">
                <Link href={e.href} className={`group flex h-full flex-col gap-3 rounded-[20px] border-[1.5px] border-ink p-6 text-ink no-underline ${e.tint}`}>
                  <DrawIcon name={e.icon} />
                  <span className="text-lg font-bold">{e.title}</span>
                  <span className="text-[15px] text-ink-soft">{e.text}</span>
                  <span className="mt-auto pt-2 text-sm font-semibold text-rose opacity-0 transition-opacity group-hover:opacity-100">Buka →</span>
                </Link>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Pojok Belajar */}
      {resources.length > 0 && (
      <section className="border-y-[1.5px] border-ink bg-sage-soft">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading eyebrow="Pojok Belajar · gratis" title="Ambil, pakai," italic="bagikan" after="." link={{ href: "/belajar", label: "Lihat semua" }} />
          <Reveal delay={0.2} className="mt-2">
            <span className="font-hand text-[26px] text-sage-dark">semuanya gratis, ya!</span>
          </Reveal>
          <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
            {resources.slice(0, 3).map((r) => (
              <StaggerItem key={r.id}><ResourceCard item={r} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      )}

      {/* Rekomendasi: Koleksiku Shopee, plus kartu favorit kalau ada */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Rekomendasi" title="Yang aku pakai" italic="sehari-hari" />
        <Reveal className="mt-10">
          <ShopeeBanner />
        </Reveal>
        {recommendations.length > 0 && (
          <Stagger className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {recommendations.slice(0, 4).map((r) => (
              <StaggerItem key={r.id}><RecommendationCard item={r} /></StaggerItem>
            ))}
          </Stagger>
        )}
      </section>

      {/* Rak Buku */}
      {books.length > 0 && (
      <section className="border-y-[1.5px] border-ink bg-[#FBF1F3]">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading eyebrow="Rak Buku" title="Buku yang aku" italic="rekomendasikan" link={{ href: "/rekomendasi#buku", label: "Lihat semua buku" }} />
          <Reveal delay={0.15} className="mt-2">
            <span className="font-hand text-[26px] text-rose">lengkap dengan review singkat dariku</span>
          </Reveal>
          <Stagger className="mt-8 grid gap-5 lg:grid-cols-2">
            {books.slice(0, 4).map((b, i) => (
              <StaggerItem key={b.id}><BookCard book={b} index={i} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      )}

      {portfolio.length > 0 && <HorizontalPortfolio items={portfolio} />}

      {/* Catatan */}
      {posts.length > 0 && (
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Catatan" title="Tulisan" italic="terbaru" link={{ href: "/catatan", label: "Lihat semua catatan" }} />
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <StaggerItem key={p.id}><PostCard post={p} /></StaggerItem>
          ))}
        </Stagger>
      </section>
      )}

      {/* Ajakan terhubung */}
      <section className="relative overflow-hidden border-t-[1.5px] border-ink bg-blush">
        <Parallax speed={0.4} className="pointer-events-none absolute left-[6%] top-10">
          <Tulip className="h-24 w-auto" />
        </Parallax>
        <Parallax speed={-0.3} className="pointer-events-none absolute bottom-10 right-[8%]">
          <Lotus className="h-auto w-32" color="#9DB59F" fill="#E6EFE4" />
        </Parallax>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-5 py-28 text-center">
          <Reveal><span className="font-hand text-[34px] leading-none text-rose">let&apos;s connect!</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-[clamp(44px,7vw,88px)] font-normal leading-[1.02]">
              Ayo <em className="text-rose">terhubung</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-lg text-ink-soft">Mau berbagi cerita, bertukar ide, atau sekadar menyapa? Pesanmu selalu aku tunggu.</p>
          </Reveal>
          <Reveal delay={0.3} className="flex flex-wrap justify-center gap-3 pt-2">
            <Magnetic><Link href="/kontak" className="inline-block rounded-full bg-rose px-7 py-3.5 font-semibold text-white no-underline">Kirim pesan</Link></Magnetic>
            <Magnetic><a href={site.social.linkedin} target="_blank" rel="noreferrer" className="inline-block rounded-full border-[1.5px] border-ink bg-cream px-6 py-3 font-semibold text-ink no-underline">LinkedIn</a></Magnetic>
            <Magnetic><a href={site.social.instagram} target="_blank" rel="noreferrer" className="inline-block rounded-full border-[1.5px] border-ink bg-cream px-6 py-3 font-semibold text-ink no-underline">Instagram</a></Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
