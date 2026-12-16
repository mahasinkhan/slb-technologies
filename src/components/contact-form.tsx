"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";

const label = "t-label-sm grid gap-2 text-ink";
const field = "input normal-case tracking-normal";

// The consultation form on /contact. `service` and `industry` come from the link that opened the page.
export function ContactForm({ services, service = "", industry = "" }: { services: { slug: string; name: string }[]; service?: string; industry?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error ?? "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === "sent" ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[520px] flex-col items-center justify-center text-center">
          <span className="flex h-16 w-16 items-center justify-center bg-brand"><Check className="h-8 w-8 text-white" strokeWidth={2.6} /></span>
          <h2 className="t-h2 mt-8 text-ink">Thank you, we have your request.</h2>
          <p className="mt-2 max-w-sm text-ink-soft">We will reply within one working day to arrange your consultation.</p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>Full name<input name="name" required autoComplete="name" className={field} placeholder="Jane Smith" /></label>
            <label className={label}>Work email<input name="email" type="email" required autoComplete="email" className={field} placeholder="jane@company.com" /></label>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>Company<input name="company" autoComplete="organization" className={field} placeholder="Company name" /></label>
            <label className={label}>Phone (optional)<input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+44 20 0000 0000" /></label>
          </div>
          <label className={label}>
            What can we help with?
            <span className="relative">
              <select name="service" defaultValue={service} className={`${field} appearance-none pr-10`}>
                <option value="">Not sure yet</option>
                {services.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
              </select>
              <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            </span>
          </label>
          <label className={label}>Project details<textarea name="message" required minLength={10} rows={6} className={`${field} resize-none`} placeholder="What are you building or improving, and when do you need it?" /></label>
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          {industry && <input type="hidden" name="industry" value={industry} />}
          {state === "error" && <p className="border-l-[3px] border-error bg-error/5 px-4 py-3 text-sm text-error">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="t-body-sm max-w-xs text-ink-soft">We use your details only to reply to this request.</p>
            <button type="submit" disabled={state === "sending"} className="btn btn-primary disabled:opacity-70">
              {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Book my consultation <ArrowRight className="arrow h-4 w-4" /></>}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
