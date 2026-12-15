"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { Reveal } from "@/components/ui/reveal";

const budgets = ["Under \u00a35k", "\u00a35k - \u00a320k", "\u00a320k - \u00a350k", "\u00a350k+", "Not sure yet"];

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 transition-all outline-none focus:border-brand-300 focus:ring-4 focus:ring-mint/60";

// `industry` tags enquiries sent from an industry page, e.g. "Hotels & resorts".
export function Contact({ industry }: { industry?: string } = {}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [budget, setBudget] = useState(budgets[4]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, budget }) });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error ?? "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
            <div className="container-x relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
                    <h2 className="font-display text-5xl leading-[1.04] text-ink md:text-[4rem]">
            Let&apos;s build something <span className="text-soft-gradient pr-[0.06em] italic">remarkable.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">Tell us what you are working on. We reply to every enquiry within one working day.</p>
          <ul className="mt-10 space-y-4 text-ink-soft">
            <li className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-brand-600" /><a href={`mailto:${site.email}`} className="hover:text-brand-700">{site.email}</a></li>
            {phoneHref && <li className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-brand-600" /><a href={phoneHref} className="hover:text-brand-700">{contact.phone}</a></li>}
            {whatsappHref && <li className="flex items-start gap-3"><MessageCircle className="mt-0.5 h-5 w-5 text-brand-600" /><a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-brand-700">Chat with us on WhatsApp</a></li>}
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-brand-600" /><span>{site.address}</span></li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="hairline relative rounded-[1.75rem] bg-white/90 p-6 shadow-lift md:p-8">
            <AnimatePresence mode="wait">
              {state === "sent" ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 ring-8 ring-brand-50/50"><CheckCircle2 className="h-8 w-8 text-brand-600" /></span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">Thank you &mdash; message received.</h3>
                  <p className="mt-2 text-ink-soft">We will be in touch within one working day.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-sm font-medium text-ink">Name<input name="name" required autoComplete="name" className={field} placeholder="Jane Smith" /></label>
                    <label className="grid gap-1.5 text-sm font-medium text-ink">Work email<input name="email" type="email" required autoComplete="email" className={field} placeholder="jane@company.com" /></label>
                  </div>
                  <label className="grid gap-1.5 text-sm font-medium text-ink">Company<input name="company" autoComplete="organization" className={field} placeholder="Company name (optional)" /></label>
                  <fieldset className="grid gap-2">
                    <legend className="mb-1.5 text-sm font-medium text-ink">Budget</legend>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button key={b} type="button" onClick={() => setBudget(b)} aria-pressed={budget === b} className={`rounded-full border px-3.5 py-1.5 text-sm transition-all ${budget === b ? "border-brand-200 bg-mint text-brand-900" : "border-line bg-white text-ink-soft hover:border-brand-300"}`}>
                          {b}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="grid gap-1.5 text-sm font-medium text-ink">Project details<textarea name="message" required minLength={10} rows={5} className={`${field} resize-none`} placeholder="What are you building, and when do you need it?" /></label>
                  <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  {industry && <input type="hidden" name="industry" value={industry} />}
                  {state === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                  <button type="submit" disabled={state === "sending"} className="group mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full btn-mint font-medium transition-all hover:-translate-y-0.5 disabled:opacity-70">
                    {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Send enquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
