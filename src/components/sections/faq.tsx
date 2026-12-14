import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

// Built on the browser's native <details>: no JavaScript needed, keyboard and screen-reader friendly.
// name="faq" keeps one answer open at a time; globals.css animates the opening where supported.
export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="container-x">
        <Reveal><Eyebrow index="05" center className="mb-6">FAQ</Eyebrow></Reveal>
        <Reveal><h2 className="font-display text-center text-4xl md:text-[3.4rem]">Frequently asked questions</h2></Reveal>
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 6) * 0.04}>
              <details name="faq" open={i === 0} className="faq-item group rounded-2xl border border-white/70 bg-white/80 shadow-soft transition-[background-color,box-shadow,border-color] duration-300 open:border-white open:bg-white open:shadow-lift">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[1.35rem] leading-snug text-ink">{f.q}</span>
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-ink/70 transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-mint group-open:text-brand-900">
                    <Plus className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </summary>
                <p className="max-w-2xl px-6 pb-6 text-[17px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
