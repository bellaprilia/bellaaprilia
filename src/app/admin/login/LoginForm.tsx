"use client";
import { useActionState } from "react";
import { signIn, type FormState } from "../actions";

const input = "w-full rounded-2xl border-[1.5px] border-ink bg-white px-4 py-3 outline-none focus:shadow-[0_0_0_4px_#FDE7EC]";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, null);
  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Email
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Kata sandi
        <input name="password" type="password" required autoComplete="current-password" className={input} />
      </label>
      <button disabled={pending} className="mt-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-cream disabled:opacity-60">
        {pending ? "Masuk..." : "Masuk"}
      </button>
      {state && !state.ok && <p role="alert" className="rounded-2xl bg-blush px-4 py-3 text-sm text-rose-dark">{state.message}</p>}
    </form>
  );
}
