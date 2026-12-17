"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { industries, industryGroups, industryHref, serviceLabels, type ServiceKey } from "@/lib/industries";
import { industryIcons, serviceIcons } from "@/components/industry-icon";
import { Aurora } from "@/components/ui/aurora";

export type PreviewData = Record<string, { intro: string; uses: { title: string; service: ServiceKey }[] }>;

// Desktop-only preview beside the server-rendered industry list. It listens for hover and focus on
// the list (one listener, no per-row components) and marks the active row with data-active.
// On phones and tablets it renders nothing, so it costs almost no work there.
export function IndustryPreview({ previews, listId }: { previews: PreviewData; listId: string }) {
  const [desktop, setDesktop] = useState(false);
  const [active, setActive] = useState(industries[0].slug);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const list = document.getElementById(listId);
    if (!desktop || !list) return;
    const pick = (e: Event) => {
      const row = (e.target as Element).closest<HTMLElement>("[data-slug]");
      if (row?.dataset.slug) setActive(row.dataset.slug);
    };
    list.addEventListener("mouseover", pick);
    list.addEventListener("focusin", pick);
    return () => {
      list.removeEventListener("mouseover", pick);
      list.removeEventListener("focusin", pick);
    };
  }, [desktop, listId]);

  useEffect(() => {
    const rows = document.getElementById(listId)?.querySelectorAll<HTMLElement>("[data-slug]") ?? [];
    rows.forEach((el) => el.toggleAttribute("data-active", desktop && el.dataset.slug === active));
  }, [active, desktop, listId]);

  if (!desktop) return null;

  const current = industries.find((i) => i.slug === active) ?? industries[0];
  const preview = previews[current.slug];
  const group = industryGroups.find((g) => g.key === current.group);
  const Icon = industryIcons[current.icon];

  return (
    <div className="sticky top-28">
      <Aurora tone="ocean" className="hairline min-h-[600px] rounded-[1.75rem] p-6 xl:p-8">
        <div key={current.slug} className="ind-swap glass relative rounded-[1.4rem] p-7 xl:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-soft">
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">{group?.label}</span>
          </div>
          <h3 className="font-display mt-7 text-[2.4rem] leading-[1.04] text-ink xl:text-[2.7rem]">{current.name}</h3>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{preview.intro}</p>
          <ul className="mt-7 space-y-2">
            {preview.uses.map((u) => {
              const S = serviceIcons[u.service];
              return (
                <li key={u.title} className="flex items-center gap-3 rounded-2xl bg-white/75 px-4 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sage text-brand-700">
                    <S className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1 text-[14.5px] leading-snug text-ink">{u.title}</span>
                  <span className="hidden shrink-0 text-[11.5px] text-muted xl:inline">{serviceLabels[u.service]}</span>
                </li>
              );
            })}
          </ul>
          <a
            href={industryHref(current.slug)}
            className="btn-mint group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full pr-2.5 pl-6 text-[15px] font-medium transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore {current.name}
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/70">
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </Aurora>
    </div>
  );
}
