import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/ui";
import { features } from "@/lib/site";

export const metadata = { title: "Toko" };

// Halaman ini disembunyikan sampai features.toko = true di src/lib/site.ts
export default function ShopPage() {
  if (!features.toko) notFound();
  return (
    <>
      <PageHero
        eyebrow="Toko"
        title="Produk digital"
        italic="Bella"
        intro="Jurnal Ramadhan, to-do list, kumpulan doa, dan aktivitas produktif lainnya. Segera hadir!"
      />
    </>
  );
}
