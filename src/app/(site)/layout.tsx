import { Footer } from "@/components/site/Footer";
import { GrowingStem, ScrollProgress } from "@/components/site/motion";
import { Navbar } from "@/components/site/Navbar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
        Lewati ke isi
      </a>
      <ScrollProgress />
      <GrowingStem />
      <Navbar />
      <main id="isi" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
