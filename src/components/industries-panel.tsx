"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { industryIcons } from "./industry-icon";
import { industriesByGroup, industryHref } from "@/lib/industries";

const ease = [0.22, 1, 0.36, 1] as const;

// The Industries mega menu. Loaded on demand by the navbar (desktop only), so its code and the
// sixteen icons are not part of the first download on any page.
export function IndustriesPanel({ onPick }: { onPick: () => void }) {
  return (
    <div className="px-6 pt-5 pb-6 xl:px-8">
      <div className="grid grid-cols-4 gap-6 xl:gap-10">
        {industriesByGroup.map((g, gi) => (
          <motion.div key={g.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: gi * 0.05, ease }}>
            <p className="font-mono text-[10.5px] tracking-[0.18em] text-muted uppercase">{g.label}</p>
            <ul className="mt-3 space-y-0.5">
              {g.items.map((i) => {
                const Icon = industryIcons[i.icon];
                return (
                  <li key={i.slug}>
                    <Link
                      href={industryHref(i.slug)}
                      prefetch={false}
                      onClick={onPick}
                      className="group -mx-2.5 flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors duration-200 hover:bg-sage/70"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage text-brand-700 transition-colors duration-200 group-hover:bg-white">
                        <Icon className="h-4 w-4" strokeWidth={1.7} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14.5px] leading-snug text-ink">{i.name}</span>
                        <span className="mt-0.5 hidden text-[12.5px] leading-snug text-muted xl:block">{i.short}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2, ease }}
        className="hairline mt-6 flex items-center justify-between gap-6 rounded-2xl bg-pearl px-5 py-4"
      >
        <p className="text-[14px] text-ink-soft">
          <span className="font-medium text-ink">Don&apos;t see your industry?</span> The same building blocks adapt to any sector.
        </p>
        <div className="flex shrink-0 items-center gap-6 text-[14px]">
          <a href="#contact" onClick={onPick} className="link-underline text-ink-soft transition-colors hover:text-ink">Talk to us</a>
          <Link href="/industries" onClick={onPick} className="group inline-flex items-center gap-1.5 font-medium text-ink">
            All industries <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
