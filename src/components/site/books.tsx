import Image from "next/image";
import type { Book } from "@/lib/types";

/** Satu tulip kecil untuk rating */
function MiniTulip({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 16 20" className="h-[18px] w-[14px] shrink-0" aria-hidden>
      <path d="M8 11v8" stroke={filled ? "#7E9A80" : "#C9B9BE"} strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M8 11C4 11 2.5 8 3 3.5 4.5 5 5.6 5.4 6.3 4.4L8 1.5 9.7 4.4C10.4 5.4 11.5 5 13 3.5 13.5 8 12 11 8 11z"
        fill={filled ? "#E98FA3" : "none"}
        stroke={filled ? "#A8495E" : "#C9B9BE"}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Rating 1–10 dalam bentuk tulip */
export function FlowerRating({ value }: { value: number | null }) {
  if (!value) return null;
  const v = Math.max(1, Math.min(10, Math.round(value)));
  return (
    <div className="flex items-center gap-2" role="img" aria-label={`Rating ${v} dari 10`}>
      <div className="flex">
        {Array.from({ length: 10 }, (_, i) => (
          <MiniTulip key={i} filled={i < v} />
        ))}
      </div>
      <span className="font-mono text-xs text-muted">{v}/10</span>
    </div>
  );
}

const coverTints = ["#F2B8C4", "#C9DCC9", "#F7E3B5", "#E6CFE0", "#BFD7E4"];

/** Sampul buku; kalau belum ada gambar, dibuat sampul sederhana dari judulnya */
function BookCover({ book, index }: { book: Book; index: number }) {
  return (
    <div className="relative aspect-[2/3] w-24 shrink-0 self-start -rotate-2 overflow-hidden rounded-[6px] shadow-[6px_8px_0_-2px_rgba(42,31,36,.15)] transition-transform duration-500 group-hover:rotate-0 group-hover:-translate-y-1 sm:w-28">
      {book.cover_url ? (
        <Image src={book.cover_url} alt={`Sampul ${book.title}`} fill sizes="112px" className="object-cover" />
      ) : (
        <div className="flex h-full flex-col justify-between border-l-[6px] border-black/10 p-2.5" style={{ background: coverTints[index % coverTints.length] }}>
          <span className="font-serif text-[13px] leading-tight text-ink">{book.title.replace(/^Contoh:\s*/, "")}</span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-ink/70">{book.author}</span>
        </div>
      )}
    </div>
  );
}

export function BookCard({ book, index = 0 }: { book: Book; index?: number }) {
  const Wrapper = book.link_url ? "a" : "div";
  const linkProps = book.link_url ? { href: book.link_url, target: "_blank", rel: "noreferrer sponsored" } : {};
  return (
    <Wrapper
      {...linkProps}
      className="group flex h-full gap-5 rounded-[20px] border-[1.5px] border-ink bg-white p-5 text-ink no-underline"
    >
      <BookCover book={book} index={index} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="font-serif text-[19px] font-medium leading-snug">{book.title}</h3>
        {book.author && <span className="font-mono text-[11.5px] uppercase tracking-wider text-muted">{book.author}</span>}
        <FlowerRating value={book.rating} />
        {book.review && (
          <p className="mt-1 w-fit max-w-full rotate-[-0.8deg] rounded-md bg-butter px-3 py-2 font-hand text-[19px] leading-snug text-ink shadow-[0_6px_12px_-10px_rgba(0,0,0,.4)]">
            “{book.review}”
          </p>
        )}
        {book.link_url && (
          <span className="mt-auto pt-1 text-sm font-semibold text-rose">
            Lihat buku <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        )}
      </div>
    </Wrapper>
  );
}
