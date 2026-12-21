"use client";
import { useTransition } from "react";
import { deleteMessage, setMessageRead } from "@/app/admin/actions";

export function MessageActions({ id, isRead, email }: { id: string; isRead: boolean; email: string }) {
  const [pending, start] = useTransition();
  return (
    <div className="mt-4 flex flex-wrap gap-2 text-sm">
      <a href={`mailto:${email}`} className="rounded-full bg-ink px-4 py-2 text-cream no-underline">Balas lewat email</a>
      <button disabled={pending} onClick={() => start(() => setMessageRead(id, !isRead))} className="rounded-full border border-ink/30 px-4 py-2">
        {isRead ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
      </button>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm("Hapus pesan ini secara permanen?")) start(() => deleteMessage(id));
        }}
        className="rounded-full px-4 py-2 text-rose-dark hover:bg-blush"
      >
        Hapus
      </button>
    </div>
  );
}
