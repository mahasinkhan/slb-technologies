import Link from "next/link";
import { ArrowRight, Building2, Check, Rocket, TrendingUp } from "lucide-react";
import { audiences } from "@/lib/content";
import { solutionHref } from "@/lib/solutions";
import { serviceHref, services } from "@/lib/services";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const icons = { startups: Rocket, growing: TrendingUp, enterprise: Building2 } as const;
const pages = { startups: "startups", growing: "growing-businesses", enterprise: "enterprises" } as const;

// Solutions: software for each stage of a business. Plain server-rendered cards, no tabs or motion.
export function Solutions() {
  return (
    <section id="solutions" className="bg-surface py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          title={<>Software for every <span className="text-brand">stage of growth.</span></>}
        />

        <div className="mt-8 grid gap-px border border-line bg-line lg:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = icons[a.key];
            return (
              <Reveal key={a.key} delay={i * 0.06} className="h-full">
                <article className="bar-hover flex h-full flex-col bg-white p-[26px] md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center bg-surface text-brand"><Icon className="h-5 w-5" strokeWidth={1.7} /></span>
                    <span className="t-label-sm text-ink-soft">{a.tab}</span>
                  </div>
                  <h3 className="mt-8 text-[26px] leading-tight font-medium tracking-[-0.02em] text-ink">{a.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-[26px] text-ink-soft">{a.body}</p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {a.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-[15px] text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.4} />{p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {a.services.map((slug) => {
                      const s = services.find((x) => x.slug === slug);
                      return s ? (
                        <Link key={slug} href={serviceHref(slug)} className="chip transition-colors hover:bg-brand-deep hover:text-white">{s.name}</Link>
                      ) : null;
                    })}
                  </div>
                  <Link href={solutionHref(pages[a.key])} className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold text-brand transition-colors hover:text-brand-deep">
                    See how we help {a.tab.toLowerCase()} <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
