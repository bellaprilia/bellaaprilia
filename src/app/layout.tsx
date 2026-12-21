import type { Metadata } from "next";
import { MotionRoot } from "@/components/site/motion";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Berbagi hal-hal kecil yang bermanfaat`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    images: ["/images/bella.jpg"],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-cream text-ink">
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
