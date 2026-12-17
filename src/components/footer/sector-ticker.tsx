"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Item = { label: string; href: string };

// Industries / Services switch above a slow ticker of large grey names. Hovering pauses it;
// people who ask for reduced motion get a still, scrollable row instead.
export function SectorTicker({ industries, services }: { industries: Item[]; services: Item[] }) {
  const [tab, setTab] = useState<"industries" | "services">("industries");
  const items = tab === "industries" ? industries : services;
  return (
    <div>
      <div role="tablist" aria-label="Browse" className="inline-flex rounded-full bg-[#f1f3f1] p-1">
        {(["industries", "services"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn("rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.04em] uppercase transition-colors", tab === t ? "bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.08)]" : "text-muted hover:text-ink")}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="group relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto">
        <ul key={tab} className="flex w-max items-center [animation:marquee_60s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation:none]">
          {[...items, ...items].map((it, i) => (
            <li key={`${it.href}-${i}`} aria-hidden={i >= items.length || undefined} className="flex items-center">
              <Link href={it.href} tabIndex={i >= items.length ? -1 : undefined} className="px-6 text-[clamp(1.6rem,2.5vw,2.6rem)] leading-tight font-medium tracking-[-0.01em] whitespace-nowrap text-[#c5cbc7] transition-colors hover:text-brand">
                {it.label}
              </Link>
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#c5cbc7]" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
