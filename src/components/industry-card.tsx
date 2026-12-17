import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industryHref, type IndustryLink, type ServiceKey } from "@/lib/industries";
import { industryIcons } from "./industry-icon";
import { cn } from "@/lib/utils";

// A linked industry card, used on /industries (soft) and in "Related industries".
// No service tags: the card names the sector and what we handle, then links through.
export function IndustryCard({ industry, soft }: { industry: IndustryLink; services?: ServiceKey[]; soft?: boolean }) {
  const Icon = industryIcons[industry.icon];
  if (soft) {
    return (
      <a href={industryHref(industry.slug)} className="group flex h-full flex-col border border-transparent bg-[#f4f5f8] p-7 transition-all duration-300 hover:border-[#d9d9e6] hover:bg-white hover:shadow-[0_18px_40px_-24px_rgb(20_20_43/0.35)]">
        <span className="flex h-11 w-11 items-center justify-center bg-white text-brand transition-colors duration-300 group-hover:bg-brand-deep group-hover:text-white">
          <Icon className="h-5 w-5" strokeWidth={1.7} />
        </span>
        <p className="mt-10 text-[21px] leading-snug font-semibold tracking-[-0.01em] text-[#14142b]">{industry.name}</p>
        <p className="mt-2 mb-8 text-[15px] leading-[1.5] text-ink-soft">{industry.short}</p>
        <span className="mt-auto flex items-center justify-between border-t border-[#d9d9e6] pt-4 text-[14px] font-medium text-[#14142b]">
          Explore
          <ArrowRight className="h-4 w-4 text-ink/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand" />
        </span>
      </a>
    );
  }
  return (
    <a href={industryHref(industry.slug)} className="bar-hover group flex h-full flex-col bg-white p-[26px] transition-colors duration-300 hover:bg-surface">
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center bg-surface text-brand transition-colors duration-300 group-hover:bg-brand-deep group-hover:text-white">
          <Icon className="h-5 w-5" strokeWidth={1.7} />
        </span>
        <ArrowUpRight className="h-5 w-5 text-ink/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
      </div>
      <p className="mt-8 text-[20px] leading-snug font-semibold tracking-[-0.01em] text-ink">{industry.name}</p>
      <p className="t-body-sm mt-2 text-ink-soft">{industry.short}</p>
    </a>
  );
}
