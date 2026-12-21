"use client";
import { AnimatePresence, motion } from "motion/react";
import { useActionState } from "react";
import { sendMessage, type ContactState } from "./actions";

const field =
  "w-full rounded-2xl border-[1.5px] border-ink bg-white px-4 py-3 text-base text-ink outline-none transition-shadow focus:shadow-[0_0_0_4px_#FDE7EC]";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, null);

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="hidden" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Nama
        <input name="name" required maxLength={120} className={field} autoComplete="name" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Email
        <input name="email" type="email" required maxLength={200} className={field} autoComplete="email" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Pesan
        <textarea name="message" required rows={6} maxLength={5000} className={field} />
      </label>
      <motion.button
        type="submit"
        disabled={pending}
        whileTap={{ scale: 0.97 }}
        className="mt-2 w-fit rounded-full bg-rose px-7 py-3.5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Mengirim..." : "Kirim pesan"}
      </motion.button>
      <AnimatePresence>
        {state && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl px-4 py-3 text-sm ${state.ok ? "bg-sage text-sage-dark" : "bg-blush text-rose-dark"}`}
          >
            {state.message}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
