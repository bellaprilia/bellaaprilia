"use client";
import { useOptimistic, useTransition } from "react";
import { togglePublished } from "@/app/admin/actions";

export function PublishToggle({ collection, id, value }: { collection: string; id: string; value: boolean }) {
  const [optimistic, setOptimistic] = useOptimistic(value);
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={optimistic}
      aria-label={optimistic ? "Tampil di website" : "Disembunyikan"}
      disabled={pending}
      onClick={() =>
        start(async () => {
          setOptimistic(!optimistic);
          await togglePublished(collection, id, !optimistic);
        })
      }
      className="flex items-center gap-2 text-sm"
    >
      <span className={`relative h-6 w-11 rounded-full transition-colors ${optimistic ? "bg-sage-dark" : "bg-ink/20"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${optimistic ? "left-[22px]" : "left-0.5"}`} />
      </span>
      <span className="w-20 text-left text-muted">{optimistic ? "Tampil" : "Draf"}</span>
    </button>
  );
}
