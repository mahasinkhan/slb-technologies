import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facts, products } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Products() {
  return (
    <section id="products" className="py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <div className="hairline rounded-[2rem] bg-pearl p-6 shadow-soft md:p-10">
            <Eyebrow index="03" className="mb-6">Products</Eyebrow>
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-start">
              <h2 className="font-display text-4xl leading-[1.08] md:text-[3.2rem]">Products we build, run and grow ourselves</h2>
              <p className="text-lg leading-relaxed text-ink-soft md:ml-auto md:max-w-sm">Running our own platforms keeps our engineering sharp and our advice practical.</p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {products.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08}>
                  <Link href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hairline group flex h-full min-h-[340px] flex-col rounded-[1.25rem] bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <div className="flex items-start justify-between">
                      <span className="text-2xl font-semibold tracking-[-0.03em]">{p.name}</span>
                      <span className="rounded-full bg-sage px-3 py-1 text-xs font-medium text-brand-800">{p.kind}</span>
                    </div>
                    <p className="font-display mt-auto pt-16 text-[1.65rem] leading-[1.25] text-ink italic">&ldquo;{p.body}&rdquo;</p>
                    <span className="mt-8 flex items-center justify-between text-ink-soft">
                      <span className="text-[15px]">{p.href.startsWith("http") ? "Visit the platform" : "Ask about a demo"}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage transition-all duration-300 group-hover:bg-mint"><ArrowRight className="h-4 w-4 text-brand-800 transition-transform duration-300 group-hover:translate-x-0.5" /></span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.08}>
                  <div className="hairline group h-full rounded-[1.25rem] bg-white p-8 shadow-soft transition-colors duration-500 hover:bg-[#eef6fb]">
                    <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
                      <span className="font-display text-6xl leading-none whitespace-nowrap italic"><Counter value={f.value} /></span>
                      <span className="max-w-[48%] text-right text-xs leading-snug text-muted">{f.note}</span>
                    </div>
                    <p className="mt-5 text-lg text-ink">{f.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
