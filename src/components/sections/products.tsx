import { ArrowUpRight, Check } from "lucide-react";
import { facts, products } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function Products() {
  return (
    <section id="products" className="bg-surface py-12 text-ink md:py-16">
      <div className="container-x">
        <SectionHeading title="Products we build, run and grow ourselves." />

        <div className="mt-8 grid gap-px bg-line lg:grid-cols-3">
          {products.map((p, i) => {
            const live = p.status === "Live";
            return (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <a href={p.href} target="_blank" rel="noreferrer" className={cn("group flex h-full flex-col p-[26px] transition-colors duration-300 md:p-9", "bg-white hover:bg-surface-soft")}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="t-label-sm text-ink-soft">{p.kind}</span>
                    <span className={cn("t-label-sm inline-flex items-center gap-1.5 px-2 py-1", live ? "bg-surface text-brand-deep" : "border border-line text-ink-soft")}>
                      <span className={cn("h-1.5 w-1.5", live ? "bg-sky [animation:pulse-dot_2s_ease-in-out_infinite]" : "bg-white/50")} />
                      {p.status}
                    </span>
                  </div>
                  <h3 className="mt-8 text-[32px] leading-tight font-medium tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-4 text-[15.5px] leading-[26px] text-ink-soft">{p.body}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-[14px] text-ink-soft"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.4} />{pt}</li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center justify-between gap-3 pt-10 text-[14px] font-medium">
                    <span className="truncate text-ink-soft">{p.domain}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-brand group-hover:bg-brand-deep group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 grid border-t border-line md:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <div className={`py-10 md:px-10 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : "md:pl-0"}`}>
                <span className="block text-[56px] leading-none font-medium tracking-[-0.03em]"><Counter value={f.value} /><span className="text-brand">.</span></span>
                <p className="mt-4 text-[18px] font-medium">{f.label}</p>
                <p className="t-body-sm mt-1 text-ink-soft">{f.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
