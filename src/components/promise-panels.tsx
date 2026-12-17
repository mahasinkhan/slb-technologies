"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type PromiseItem = { title: string; body: string };

const fills = [
  "bg-[linear-gradient(160deg,#e3f8ee_0%,#bfeedb_100%)]",
  "bg-[linear-gradient(160deg,#e6f2ec_0%,#8fd8cf_100%)]",
  "bg-[linear-gradient(160deg,#f6faf8_0%,#a9d6ee_100%)]",
  "bg-[linear-gradient(160deg,#e3f8ee_0%,#8fd8cf_100%)]",
  "bg-[linear-gradient(160deg,#fbfcfa_0%,#bfeedb_100%)]",
];

// Pulse-style expanding panels: one panel is open, the others show a vertical title.
// Hover, focus or tap opens a panel. On small screens every panel shows in full, stacked.
export function PromisePanels({ items }: { items: PromiseItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <div className="hidden h-[420px] gap-3 lg:flex">
        {items.map((p, i) => {
          const active = i === open;
          return (
            <button
              key={p.title}
              type="button"
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onClick={() => setOpen(i)}
              aria-expanded={active}
              className={cn("relative isolate overflow-hidden text-left text-ink ring-1 ring-line transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", active ? "grow-[5]" : "grow", fills[i % fills.length])}
              style={{ flexBasis: 0 }}
            >
                            <span aria-hidden className="absolute inset-0 -z-10 [background:repeating-linear-gradient(125deg,transparent_0_22px,rgb(6_116_74/0.10)_22px_23px,transparent_23px_46px)]" />
              <span className={cn("absolute bottom-6 left-1/2 origin-center -translate-x-1/2 text-[19px] font-medium whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180", active ? "opacity-0" : "opacity-100")}>{p.title}</span>
              <span className={cn("absolute inset-x-7 bottom-7 transition-all duration-500", active ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-3 opacity-0")}>
                <span className="block text-[24px] leading-tight font-semibold text-brand-deep">{p.title}</span>
                <span className="mt-2 block max-w-md text-[15px] leading-[1.55] text-ink-soft">{p.body}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 lg:hidden">
        {items.map((p, i) => (
          <div key={p.title} className={cn("relative overflow-hidden p-6 text-ink ring-1 ring-line", fills[i % fills.length])}>
                        <p className="relative text-[21px] font-medium">{p.title}</p>
            <p className="relative mt-2 text-[15px] leading-[1.55] text-ink-soft">{p.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
