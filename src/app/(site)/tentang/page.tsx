import Image from "next/image";
import Link from "next/link";
import { DrawIcon } from "@/components/site/icons";
import { CountUp, Parallax, Reveal, Stagger, StaggerItem, TiltCard } from "@/components/site/motion";
import { Eyebrow, PageHero } from "@/components/site/ui";
import { site } from "@/lib/site";

export const metadata = { title: "Tentang" };

const timeline = [
  { year: "2022", title: "Mulai bekerja di lingkungan kampus", text: "Belajar mengelola administrasi, data, dan dokumen, ikut mendampingi akreditasi 4 program studi, sekaligus menghidupkan kembali Instagram fakultas hingga 1.300+ followers." },
  { year: "2023", title: "Kuliah Administrasi Publik", text: "Masuk Program Studi Administrasi Publik, FISIP Universitas Djuanda, sambil tetap bekerja." },
  { year: "2024–2025", title: "Belajar dan berbagi", text: "Aktif mempresentasikan karya ilmiah dan meraih Best Presenter di seminar nasional FISIP." },
  { year: "2026", title: "Google Student Ambassador & Mahasiswa Teladan", text: "Mengadakan 8 kegiatan edukasi AI, lalu menerima Chancellor Award sebagai Mahasiswa Teladan." },
];

const values = [
  { icon: "spark" as const, title: "Penasaran", text: "Senang mencoba alat dan cara baru, terutama yang membuat pekerjaan lebih ringan." },
  { icon: "notes" as const, title: "Rapi", text: "Terbiasa dengan data, dokumen, dan detail kecil yang sering terlewat." },
  { icon: "heart" as const, title: "Suka berbagi", text: "Apa yang aku pelajari, aku tulis dan bagikan supaya bisa dipakai orang lain juga." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Tentang" title="Halo, aku" italic="Bella." note="senang kamu mampir!" />

      <section className="mx-auto flex max-w-6xl flex-wrap items-start gap-14 px-5 pb-24">
        <Parallax speed={0.08} className="flex-[1_1_300px]">
          <figure className="relative mx-auto w-full max-w-[360px] -rotate-2 bg-white p-3.5 pb-4 shadow-[0_24px_48px_-24px_rgba(90,40,55,.55)]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/bella.jpg" alt="Bella Aprilia" fill sizes="360px" className="object-cover object-[50%_62%]" />
            </div>
            <figcaption className="mt-2 text-center font-hand text-[26px]">Bella Aprilia</figcaption>
          </figure>
        </Parallax>

        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5 text-lg text-ink-soft">
          <Reveal>
            <p>
              Aku Bella, mahasiswa Administrasi Publik di Universitas Djuanda, Bogor. Sejak 2022 aku
              bekerja di lingkungan kampus sambil kuliah. Awalnya terasa berat, tapi justru dari situ aku
              belajar membagi waktu, bekerja dengan rapi, dan menikmati proses.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Aku tertarik pada pelayanan publik, pemanfaatan AI, dan cara-cara sederhana supaya pekerjaan
              lebih produktif. Tahun 2026 aku menjadi Google Student Ambassador dan berbagi tentang AI ke
              ratusan teman mahasiswa.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              Website ini aku buat untuk mengumpulkan catatan, template, dan rekomendasi yang semoga
              bermanfaat untukmu juga.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="flex flex-wrap gap-3 pt-2">
            <a href={site.cvUrl} download="CV Bella Aprilia.pdf" className="rounded-full bg-ink px-6 py-3 text-base font-semibold text-cream no-underline">Unduh CV</a>
            <Link href="/portofolio" className="rounded-full border-[1.5px] border-ink px-6 py-3 text-base font-semibold text-ink no-underline">Lihat portofolio</Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y-[1.5px] border-ink bg-blush">
        <Stagger className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-14 md:grid-cols-4">
          {[
            { n: 1.3, d: 1, s: "K+", label: "followers Instagram fakultas" },
            { n: 250, d: 0, s: "+", label: "peserta workshop AI" },
            { n: 92, d: 0, s: "K+", label: "views konten edukasi" },
            { n: 4, d: 0, s: "", label: "prodi didampingi akreditasi" },
          ].map((s) => (
            <StaggerItem key={s.label}>
              <div className="font-serif text-[52px] leading-none"><CountUp to={s.n} decimals={s.d} suffix={s.s} /></div>
              <div className="mt-1 text-sm text-ink-soft">{s.label}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24">
        <Reveal><Eyebrow>Perjalanan</Eyebrow></Reveal>
        <ol className="relative mt-8 border-l-[1.5px] border-dashed border-ink/40 pl-8">
          {timeline.map((t, i) => (
            <li key={t.year} className="relative pb-12 last:pb-0">
              <Reveal delay={i * 0.05}>
                <span className="absolute -left-[42px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-ink bg-cream">
                  <span className="h-2 w-2 rounded-full bg-rose" />
                </span>
                <span className="font-mono text-sm text-muted">{t.year}</span>
                <h3 className="mt-1 font-serif text-2xl">{t.title}</h3>
                <p className="mt-2 text-ink-soft">{t.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal><Eyebrow>Yang aku bawa</Eyebrow></Reveal>
        <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <StaggerItem key={v.title}>
              <TiltCard className="group h-full rounded-[20px] border-[1.5px] border-ink bg-white p-6">
                <DrawIcon name={v.icon} />
                <h3 className="mt-3 text-lg font-bold">{v.title}</h3>
                <p className="mt-1 text-ink-soft">{v.text}</p>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
