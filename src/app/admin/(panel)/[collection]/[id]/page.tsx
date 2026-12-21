import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentForm } from "@/components/admin/ContentForm";
import { getCollection } from "@/lib/admin-config";
import { getAdmin } from "@/lib/admin-auth";
import { deleteItem, saveItem } from "../../../actions";

export default async function EditItem(props: PageProps<"/admin/[collection]/[id]">) {
  const { collection, id } = await props.params;
  const search = await props.searchParams;
  const col = getCollection(collection);
  if (!col) notFound();
  const isNew = id === "baru";
  const admin = await getAdmin();

  let row: Record<string, unknown> = { published: true };
  if (!isNew && admin.supabase) {
    const { data } = await admin.supabase.from(col.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    row = data;
  }

  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <Link href={`/admin/${col.key}`} className="w-fit text-sm text-rose no-underline">← {col.label}</Link>
      <h1 className="font-serif text-4xl">{isNew ? `Tambah ${col.singular}` : `Ubah ${col.singular}`}</h1>
      <ContentForm
        collectionKey={col.key}
        action={saveItem.bind(null, col.key, isNew ? null : id)}
        onDelete={isNew ? null : deleteItem.bind(null, col.key, id)}
        initial={row}
        justSaved={search.tersimpan === "1"}
        publicHref={!isNew && col.publicPath ? col.publicPath(row) : null}
      />
    </div>
  );
}
