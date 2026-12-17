import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

// Native <details>: no JavaScript, keyboard and screen-reader friendly.
export function Faq() {
  return (
    <section id="faq" className="py-12 md:py-16">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <h2 className="t-h1 text-ink">Frequently asked questions.</h2>
            <p className="t-body-lg mt-5 text-ink-soft">Can&apos;t find what you need? Ask us directly and we reply within one working day.</p>
            <a href="/contact" className="btn btn-outline mt-8">Ask a question</a>
          </div>
        </Reveal>
        <div className="border-t-2 border-ink">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 6) * 0.03}>
              <details name="faq" open={i === 0} className="faq-item group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-[18px] leading-[28px] font-semibold text-ink transition-colors group-open:text-brand">{f.q}</span>
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-ink transition-colors duration-300 group-open:border-brand group-open:bg-brand group-open:text-white">
                    <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" strokeWidth={2} />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-[16px] leading-[28px] text-ink-soft">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
