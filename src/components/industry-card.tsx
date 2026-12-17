import { ArrowUpRight } from "lucide-react";
import { industryHref, serviceLabels, type IndustryLink, type ServiceKey } from "@/lib/industries";
import { industryIcons } from "./industry-icon";

// A linked industry card, used on /industries and in "Related industries".
export function IndustryCard({ industry, services }: { industry: IndustryLink; services?: ServiceKey[] }) {
  const Icon = industryIcons[industry.icon];
  return (
    <a
      href={industryHref(industry.slug)}
      className="hairline group flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-[#f4fbf7] hover:shadow-lift"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-brand-700 transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-mint">
          <Icon className="h-5 w-5" strokeWidth={1.7} />
        </span>
        <ArrowUpRight className="h-4 w-4 text-ink/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
      </div>
      <p className="font-display mt-6 text-[1.55rem] leading-tight text-ink">{industry.name}</p>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{industry.short}</p>
      {services && services.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {services.map((s) => (
            <li key={s} className="rounded-full bg-sage px-2.5 py-1 text-[11.5px] text-brand-800">{serviceLabels[s]}</li>
          ))}
        </ul>
      )}
    </a>
  );
}
