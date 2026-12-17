import { industryGroups, type IndustryLink, type ServiceKey } from "@/lib/industries";
import { IndustryCard } from "./industry-card";

type Item = IndustryLink & { services: ServiceKey[] };

// All industries in one grid with group filters. Pure HTML and CSS: the filters are radio buttons,
// and a few rules in globals.css hide the cards that don't match, so this needs no JavaScript.
// Every card is in the page's HTML for search engines and for browsers without :has() support.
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
          <label key={f.key} className="ind-chip hairline inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] text-ink-soft shadow-soft transition-colors duration-300 hover:text-ink">
            <input type="radio" name="industry-filter" value={f.key} defaultChecked={f.key === "all"} className="sr-only" />
            {f.label}
            <span className="ind-count rounded-full bg-sage px-1.5 text-[11px] text-brand-800">{f.count}</span>
          </label>
        ))}
      </fieldset>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, k) => (
          <li key={it.slug} data-group={it.group} className="ind-swap" style={{ animationDelay: `${Math.min(k, 8) * 0.035}s` }}>
            <IndustryCard industry={it} services={it.services} />
          </li>
        ))}
      </ul>
    </div>
  );
}
