import { DrawIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/motion";
import { PageHero } from "@/components/site/ui";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata = { title: "Ayo terhubung" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Ayo"
        italic="terhubung."
        intro="Mau berbagi cerita, bertukar ide, atau sekadar menyapa? Tulis pesanmu di sini, nanti aku balas lewat email."
        note="let's connect!"
      />
      <section className="mx-auto flex max-w-6xl flex-wrap gap-12 px-5 pb-24">
        <Reveal className="min-w-0 flex-[1_1_480px]">
          <ContactForm />
        </Reveal>
        <Reveal delay={0.15} className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
          {[
            { href: site.social.linkedin, label: "LinkedIn", text: "Jejaring profesional", icon: "portfolio" as const },
            { href: site.social.instagram, label: "Instagram", text: "Konten edukasi AI & keseharian", icon: "spark" as const },
            { href: `mailto:${site.email}`, label: "Email", text: site.email, icon: "mail" as const },
            { href: site.cvUrl, label: "Unduh CV", text: "Format PDF", icon: "notes" as const, download: true },
          ].map((c) => (
            <a key={c.label} href={c.href} {...("download" in c ? { download: "CV Bella Aprilia.pdf" } : { target: "_blank", rel: "noreferrer" })} className="group flex items-center gap-4 rounded-[18px] border-[1.5px] border-ink bg-white p-5 text-ink no-underline transition-transform hover:-translate-y-1">
              <DrawIcon name={c.icon} size={36} />
              <span className="flex min-w-0 flex-col">
                <span className="font-bold">{c.label}</span>
                <span className="truncate text-sm text-ink-soft">{c.text}</span>
              </span>
            </a>
          ))}
        </Reveal>
      </section>
    </>
  );
}
