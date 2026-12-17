import { industryGroups, type IndustryLink, type ServiceKey } from "@/lib/industries";
import { ArrowRight } from "lucide-react";
import { IndustryCard } from "./industry-card";

type Item = IndustryLink & { services: ServiceKey[] };

const OTHER = ["Government & public sector", "Non-profits & charities", "Energy & utilities", "Telecoms", "Media & entertainment", "Agriculture", "Insurance", "Facilities management"];

// All industries with group filters. Pure HTML and CSS: radio buttons plus rules in globals.css.
export function IndustryGrid({ items }: { items: Item[] }) {
  const filters = [
    { key: "all", label: "All industries", count: items.length },
    ...industryGroups.map((g) => ({ key: g.key, label: g.label, count: items.filter((i) => i.group === g.key).length })),
  ];

  return (
    <div className="ind-filter">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Filter industries</legend>
        {filters.map((f) => (
          <label key={f.key} className="ind-chip inline-flex h-11 cursor-pointer items-center gap-2.5 border border-[#d9d9e6] bg-white px-5 text-[14px] font-medium text-[#14142b] transition-colors hover:border-[#14142b]">
            <input type="radio" name="industry-filter" value={f.key} defaultChecked={f.key === "all"} className="sr-only" />
            {f.label}
            <span className="ind-count bg-[#f2f2f7] px-2 py-0.5 text-[11px] text-[#14142b]">{f.count}</span>
          </label>
        ))}
      </fieldset>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-4">
        {items.map((it, k) => (
          <li key={it.slug} data-group={it.group} className="ind-swap" style={{ animationDelay: `${Math.min(k, 8) * 0.035}s` }}>
            <IndustryCard industry={it} services={it.services} soft />
          </li>
        ))}
        {/* Always shown, under every filter: the sectors above are where we started, not a limit */}
        <li className="sm:col-span-2 lg:col-span-4">
          <div className="grid gap-6 border border-[#d9d9e6] bg-white p-7 md:p-9 lg:grid-cols-[1.1fr_1.6fr_auto] lg:items-center lg:gap-12">
            <div>
              <p className="text-[21px] leading-snug font-semibold tracking-[-0.01em] text-[#14142b]">Other industries</p>
              <p className="mt-2 max-w-md text-[15px] leading-[1.5] text-ink-soft">If your teams answer calls, messages, forms or paperwork, the same building blocks apply.</p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-[#14142b]">
              {OTHER.map((o) => (
                <li key={o} className="flex items-center gap-2.5"><span aria-hidden className="h-1.5 w-1.5 bg-brand" />{o}</li>
              ))}
            </ul>
            <a href="/contact" className="group inline-flex h-[47px] items-center gap-2.5 justify-self-start bg-brand px-6 text-[14px] font-medium text-white transition-colors hover:bg-brand-deep lg:justify-self-end">
              Talk to us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </li>
      </ul>
    </div>
  );
}
