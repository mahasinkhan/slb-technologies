"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type PromiseItem = { title: string; body: string };

const fills = [
  "bg-[linear-gradient(160deg,#2b6fe8_0%,#8a8fd8_55%,#d9a6bf_100%)]",
  "bg-[linear-gradient(160deg,#0f5d69_0%,#4b97a2_55%,#b9dfe6_100%)]",
  "bg-[linear-gradient(160deg,#1a1060_0%,#534ed3_55%,#a89cf0_100%)]",
  "bg-[linear-gradient(160deg,#0c5cdc_0%,#5b91ff_55%,#bfd3ff_100%)]",
  "bg-[linear-gradient(160deg,#17707f_0%,#6fb7c4_55%,#e0b8c8_100%)]",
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
              className={cn("relative isolate overflow-hidden text-left text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", active ? "grow-[5]" : "grow", fills[i % fills.length])}
              style={{ flexBasis: 0 }}
            >
              <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_40%,rgb(10_14_40/0.55)_100%)]" />
              <span aria-hidden className="absolute inset-0 -z-10 opacity-30 [background:repeating-linear-gradient(125deg,transparent_0_22px,rgb(255_255_255/0.35)_22px_23px,transparent_23px_46px)]" />
              <span className={cn("absolute bottom-6 left-1/2 origin-center -translate-x-1/2 text-[19px] font-medium whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180", active ? "opacity-0" : "opacity-100")}>{p.title}</span>
              <span className={cn("absolute inset-x-7 bottom-7 transition-all duration-500", active ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-3 opacity-0")}>
                <span className="block text-[24px] leading-tight font-medium">{p.title}</span>
                <span className="mt-2 block max-w-md text-[15px] leading-[1.55] text-white/90">{p.body}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 lg:hidden">
        {items.map((p, i) => (
          <div key={p.title} className={cn("relative overflow-hidden p-6 text-white", fills[i % fills.length])}>
            <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgb(10_14_40/0.5)_100%)]" />
            <p className="relative text-[21px] font-medium">{p.title}</p>
            <p className="relative mt-2 text-[15px] leading-[1.55] text-white/90">{p.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
