import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries, industryGroups, industryHref } from "@/lib/industries";
import { industryIcons } from "@/components/industry-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

// Plain server-rendered list: every row is a normal link.
export function Industries() {
  return (
    <section id="industries" className=" py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          title={<>Built for the way <span className="text-brand">your industry</span> works.</>}
        />

        <div className="mt-8 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {industryGroups.map((g, gi) => (
            <Reveal key={g.key} delay={gi * 0.06}>
              <p className="t-label border-b-2 border-ink pb-3 text-ink">{g.label}</p>
              <ul>
                {industries.filter((i) => i.group === g.key).map((i) => {
                  const I = industryIcons[i.icon];
                  return (
                    <li key={i.slug} className="border-b border-line">
                      <a href={industryHref(i.slug)} className="group flex items-center gap-3 py-4 transition-colors hover:text-brand">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center icon-tile transition-colors group-hover:icon-tile-hot"><I className="h-4 w-4" strokeWidth={1.7} /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] leading-snug font-medium">{i.name}</span>
                          <span className="t-body-sm block truncate text-ink-soft">{i.short}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/25 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-col gap-6 bg-surface px-[26px] py-8 text-ink sm:flex-row sm:items-center sm:justify-between md:px-10">
            <div>
              <p className="t-h3">Don&apos;t see your industry?</p>
              <p className="mt-1 text-ink-soft">The same building blocks adapt to any sector.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="/contact" className="btn btn-outline">Talk to us</a>
              <a href="/industries" className="btn btn-primary">All industries <ArrowRight className="arrow h-4 w-4" /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
