import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries, industryGroups, industryHref } from "@/lib/industries";
import { industryDetails } from "@/lib/industry-details";
import { industryIcons } from "@/components/industry-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryPreview, type PreviewData } from "./industry-preview";

const LIST_ID = "industry-list";

// The list is plain server-rendered HTML (every row is a normal link). Only the desktop preview
// panel beside it runs JavaScript.
export function Industries() {
  const previews: PreviewData = Object.fromEntries(
    industries.map((i) => [
      i.slug,
      { intro: industryDetails[i.slug].intro, uses: industryDetails[i.slug].uses.slice(0, 3).map((u) => ({ title: u.title, service: u.service })) },
    ]),
  );

  return (
    <section id="industries" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Industries"
          title={<>Built for the way <span className="text-soft-gradient pr-[0.05em] italic">your industry</span> works</>}
          body="Sixteen industries and counting. The same proven AI building blocks, shaped around the systems, rules and customers of your sector."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-12 xl:gap-16">
          <div id={LIST_ID} className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {industryGroups.map((g, gi) => (
              <Reveal key={g.key} delay={(gi % 2) * 0.06}>
                <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">{g.label}</p>
                <ul className="mt-3 border-t border-line">
                  {industries.filter((i) => i.group === g.key).map((i) => {
                    const I = industryIcons[i.icon];
                    return (
                      <li key={i.slug} className="border-b border-line">
                        <a
                          href={industryHref(i.slug)}
                          data-slug={i.slug}
                          className="group -mx-3 flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-300 hover:bg-white/70 lg:data-active:bg-white lg:data-active:shadow-soft"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage text-brand-700 transition-colors duration-300 lg:group-data-active:bg-mint lg:group-data-active:text-brand-800">
                            <I className="h-[17px] w-[17px]" strokeWidth={1.7} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15.5px] leading-snug text-ink">{i.name}</span>
                            <span className="block truncate text-[13px] text-muted lg:hidden">{i.short}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/25 transition-all duration-300 group-hover:text-ink lg:group-data-active:translate-x-0.5 lg:group-data-active:-translate-y-0.5 lg:group-data-active:text-ink" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="hidden lg:block">
            <IndustryPreview previews={previews} listId={LIST_ID} />
          </div>
        </div>

        <Reveal className="mt-12">
          <div className="hairline flex flex-col gap-4 rounded-2xl bg-pearl px-6 py-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] text-ink-soft">
              <span className="font-medium text-ink">Don&apos;t see your industry?</span> The same building blocks adapt to any sector.
            </p>
            <div className="flex shrink-0 items-center gap-6 text-[15px]">
              <a href="#contact" className="link-underline text-ink-soft transition-colors hover:text-ink">Talk to us</a>
              <a href="/industries" className="group inline-flex items-center gap-1.5 font-medium text-ink">
                All industries <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
