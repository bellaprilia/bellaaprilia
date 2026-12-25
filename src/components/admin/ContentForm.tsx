"use client";
import { useActionState, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { FormState } from "@/app/admin/actions";
import { getCollection, type Field } from "@/lib/admin-config";
import { slugify } from "@/lib/format";
import { ImageField } from "./ImageField";

const input =
  "w-full rounded-2xl border-[1.5px] border-ink/25 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-ink focus:shadow-[0_0_0_4px_#FDE7EC]";

function toLocalInput(iso: unknown) {
  const d = iso ? new Date(String(iso)) : new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function ContentForm({
  collectionKey,
  action,
  onDelete,
  initial,
  justSaved,
  publicHref,
}: {
  collectionKey: string;
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  onDelete: (() => Promise<void>) | null;
  initial: Record<string, unknown>;
  justSaved?: boolean;
  publicHref: string | null;
}) {
  const col = getCollection(collectionKey)!;
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    justSaved ? { ok: true, message: "Tersimpan!" } : null,
  );
  const [title, setTitle] = useState(String(initial[col.titleField] ?? ""));
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [slug, setSlug] = useState(String(initial.slug ?? ""));

  const renderField = (f: Field) => {
    const v = initial[f.name];
    switch (f.type) {
      case "text":
        if (f.name === col.titleField) {
          return (
            <input
              name={f.name}
              required={f.required}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className={`${input} font-serif text-xl`}
            />
          );
        }
        return <input name={f.name} defaultValue={String(v ?? "")} placeholder={f.placeholder} required={f.required} className={input} />;
      case "slug":
        return (
          <input
            name={f.name}
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
            className={`${input} font-mono text-sm`}
          />
        );
      case "url":
        return <input name={f.name} type="url" defaultValue={String(v ?? "")} placeholder="https://" required={f.required} className={input} />;
      case "number":
        return <input name={f.name} type="number" defaultValue={Number(v ?? 0)} className={`${input} w-40`} />;
      case "datetime":
        return <input name={f.name} type="datetime-local" defaultValue={toLocalInput(v)} className={`${input} w-auto`} />;
      case "textarea":
        return <textarea name={f.name} defaultValue={String(v ?? "")} rows={3} className={input} />;
      case "select":
        return (
          <select name={f.name} defaultValue={String(v ?? f.options?.[0] ?? "")} className={input}>
            {f.options?.map((o) => <option key={o}>{o}</option>)}
          </select>
        );
      case "boolean":
        return (
          <label className="flex w-fit cursor-pointer items-center gap-3">
            <input name={f.name} type="checkbox" defaultChecked={Boolean(v)} className="peer sr-only" />
            <span className="relative h-7 w-12 rounded-full bg-ink/20 transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:bg-sage-dark peer-checked:after:left-6 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-rose" />
            <span className="text-sm">{f.label}</span>
          </label>
        );
      case "image":
        return <ImageField name={f.name} initial={v ? String(v) : ""} folder={col.key} />;
      case "markdown":
        return <MarkdownField name={f.name} initial={String(v ?? "")} />;
      case "rating":
        return <RatingField name={f.name} initial={Number(v ?? 0)} />;
    }
  };

  return (
    <form action={formAction} className="flex flex-col gap-6 rounded-3xl border-[1.5px] border-ink bg-white p-6 md:p-8">
      {col.fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-1.5">
          {f.type !== "boolean" && (
            <label className="text-sm font-semibold">
              {f.label} {f.required && <span className="text-rose">*</span>}
            </label>
          )}
          {renderField(f)}
          {f.help && <span className="text-xs text-muted">{f.help}</span>}
        </div>
      ))}

      <div className="sticky bottom-4 flex flex-wrap items-center gap-3 rounded-2xl bg-white/90 py-2 backdrop-blur">
        <button disabled={pending} className="rounded-full bg-ink px-6 py-3 font-semibold text-cream disabled:opacity-60">
          {pending ? "Menyimpan..." : "Simpan"}
        </button>
        {publicHref && (
          <a href={publicHref} target="_blank" className="rounded-full border border-ink/30 px-5 py-3 text-sm text-ink no-underline">
            Lihat di website ↗
          </a>
        )}
        {state && (
          <span role="status" className={`text-sm ${state.ok ? "text-sage-dark" : "text-rose-dark"}`}>{state.message}</span>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={async () => {
              if (confirm("Hapus permanen? Tindakan ini tidak bisa dibatalkan.")) await onDelete();
            }}
            className="ml-auto rounded-full px-4 py-3 text-sm text-rose-dark hover:bg-blush"
          >
            Hapus
          </button>
        )}
      </div>
    </form>
  );
}

function MarkdownField({ name, initial }: { name: string; initial: string }) {
  const [value, setValue] = useState(initial);
  const [tab, setTab] = useState<"tulis" | "pratinjau">("tulis");
  return (
    <div className="overflow-hidden rounded-2xl border-[1.5px] border-ink/25">
      <div className="flex gap-1 border-b border-ink/10 bg-cream p-1.5">
        {(["tulis", "pratinjau"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-xl px-4 py-1.5 text-sm capitalize ${tab === t ? "bg-ink text-cream" : "hover:bg-blush"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <textarea
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={18}
        className={`w-full resize-y bg-white p-4 font-mono text-sm leading-relaxed outline-none ${tab === "tulis" ? "" : "hidden"}`}
      />
      {tab === "pratinjau" && (
        <div className="prose-bella min-h-[300px] bg-white p-6">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value || "_Belum ada isi._"}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

/** Pilih rating 1–10 dengan mengklik tulip */
function RatingField({ name, initial }: { name: string; initial: number }) {
  const [value, setValue] = useState(initial);
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input type="hidden" name={name} value={value || ""} />
      <div className="flex" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
        {Array.from({ length: 10 }, (_, i) => {
          const n = i + 1;
          const filled = n <= shown;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              aria-label={`${n} dari 10`}
              onClick={() => setValue(n)}
              onMouseEnter={() => setHover(n)}
              className="p-0.5 transition-transform hover:scale-125"
            >
              <svg viewBox="0 0 16 20" className="h-7 w-6" aria-hidden>
                <path d="M8 11v8" stroke={filled ? "#7E9A80" : "#C9B9BE"} strokeWidth="1.4" strokeLinecap="round" />
                <path
                  d="M8 11C4 11 2.5 8 3 3.5 4.5 5 5.6 5.4 6.3 4.4L8 1.5 9.7 4.4C10.4 5.4 11.5 5 13 3.5 13.5 8 12 11 8 11z"
                  fill={filled ? "#E98FA3" : "none"}
                  stroke={filled ? "#A8495E" : "#C9B9BE"}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          );
        })}
      </div>
      <span className="font-mono text-sm text-muted">{value ? `${value}/10` : "belum dinilai"}</span>
      {value > 0 && (
        <button type="button" onClick={() => setValue(0)} className="text-xs text-muted hover:text-rose-dark">
          hapus
        </button>
      )}
    </div>
  );
}
