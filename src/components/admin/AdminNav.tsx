"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { collections } from "@/lib/admin-config";

const items = [
  { href: "/admin", label: "Ringkasan" },
  ...collections.map((c) => ({ href: `/admin/${c.key}`, label: c.label })),
  { href: "/admin/pesan", label: "Pesan masuk" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Menu dashboard" className="flex gap-1 overflow-x-auto lg:flex-col">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[15px] no-underline transition-colors ${
              active ? "bg-ink text-cream" : "text-ink hover:bg-blush"
            }`}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
