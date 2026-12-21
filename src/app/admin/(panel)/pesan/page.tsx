import { MessageActions } from "@/components/admin/MessageActions";
import { getAdmin } from "@/lib/admin-auth";
import type { Message } from "@/lib/types";

export default async function MessagesPage() {
  const admin = await getAdmin();
  let messages: Message[] = [];
  if (admin.supabase) {
    const { data } = await admin.supabase.from("messages").select("*").order("created_at", { ascending: false });
    messages = (data as Message[]) ?? [];
  }
  const fmt = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <h1 className="font-serif text-4xl">Pesan masuk</h1>
      {messages.length === 0 ? (
        <div className="rounded-3xl border-[1.5px] border-dashed border-ink/30 bg-white p-10 text-center text-ink-soft">
          Belum ada pesan. Pesan dari halaman Kontak akan muncul di sini.
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {messages.map((m) => (
            <li key={m.id} className={`rounded-3xl border-[1.5px] p-6 ${m.is_read ? "border-ink/15 bg-white" : "border-ink bg-blush"}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-semibold">{m.name}</span>{" "}
                  <a href={`mailto:${m.email}`} className="text-sm text-rose">{m.email}</a>
                </div>
                <span className="font-mono text-xs text-muted">{fmt.format(new Date(m.created_at))}</span>
              </div>
              <p className="mt-3 whitespace-pre-line text-ink-soft">{m.message}</p>
              <MessageActions id={m.id} isRead={m.is_read} email={m.email} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
