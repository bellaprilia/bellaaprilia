"use client";
// Tombol filter kategori dengan animasi perpindahan kartu.
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState, type ReactNode } from "react";

export function FilterTabs<T extends { id: string; category: string | null }>({
  items,
  categories,
  render,
  gridClass,
  empty = "Belum ada isi di kategori ini.",
}: {
  items: T[];
  categories: string[];
  render: (item: T) => ReactNode;
  gridClass: string;
  empty?: string;
}) {
  const [active, setActive] = useState("Semua");
  const used = categories.filter((c) => items.some((i) => i.category === c));
  const shown = active === "Semua" ? items : items.filter((i) => i.category === active);

  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Kategori" className="mb-10 flex flex-wrap gap-2">
        {["Semua", ...used].map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`relative rounded-full border-[1.5px] border-ink px-4 py-2 text-sm font-semibold transition-colors ${
              active === c ? "text-cream" : "text-ink hover:bg-blush"
            }`}
          >
            {active === c && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className={gridClass}>
        <AnimatePresence mode="popLayout">
          {shown.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              {render(item)}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="text-ink-soft">{empty}</p>}
    </LayoutGroup>
  );
}
