import Link from "next/link";
import { notFound } from "next/navigation";
import { PublishToggle } from "@/components/admin/PublishToggle";
import { getCollection } from "@/lib/admin-config";
import { getAdmin } from "@/lib/admin-auth";

export default async function CollectionList(props: PageProps<"/admin/[collection]">) {
  const { collection } = await props.params;
  const col = getCollection(collection);
  if (!col) notFound();
  const admin = await getAdmin();
  let rows: Record<string, unknown>[] = [];
  if (admin.supabase) {
    const columns = ["id", "published", col.titleField, col.subtitleField].filter(Boolean).join(", ");
    const { data } = await admin.supabase.from(col.table).select(columns).order(col.order.column, { ascending: col.order.ascending });
    rows = (data as unknown as Record<string, unknown>[]) ?? [];
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-4xl">{col.label}</h1>
        <Link href={`/admin/${col.key}/baru`} className="rounded-full bg-rose px-5 py-2.5 font-semibold text-white no-underline">+ Tambah {col.singular}</Link>
      </div>
      {rows.length === 0 ? (
        <div className="rounded-3xl border-[1.5px] border-dashed border-ink/30 bg-white p-10 text-center text-ink-soft">
          Belum ada isi. Selama kosong, website menampilkan data contoh.
        </div>
      ) : (
        <ul className="divide-y divide-ink/10 overflow-hidden rounded-3xl border-[1.5px] border-ink bg-white">
          {rows.map((r) => (
            <li key={String(r.id)} className="flex flex-wrap items-center gap-4 p-4 md:px-6">
              <div className="min-w-0 flex-1">
                <Link href={`/admin/${col.key}/${r.id}`} className="font-semibold text-ink no-underline hover:text-rose">
                  {String(r[col.titleField] ?? "(tanpa judul)")}
                </Link>
                {col.subtitleField && r[col.subtitleField] ? (
                  <div className="text-sm text-muted">{String(r[col.subtitleField])}</div>
                ) : null}
              </div>
              <PublishToggle collection={col.key} id={String(r.id)} value={Boolean(r.published)} />
              <Link href={`/admin/${col.key}/${r.id}`} className="rounded-full border border-ink/30 px-4 py-1.5 text-sm text-ink no-underline">Ubah</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
