"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { industryIcons } from "./industry-icon";
import { industriesByGroup, industryHref } from "@/lib/industries";

const ease = [0.22, 1, 0.36, 1] as const;

// The Industries mega menu, loaded on demand by the navbar (desktop only).
export function IndustriesPanel({ onPick }: { onPick: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-10">
        {industriesByGroup.map((g, gi) => (
          <motion.div key={g.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: gi * 0.04, ease }}>
            <p className="t-label border-b-2 border-ink pb-3 text-ink">{g.label}</p>
            <ul className="mt-2">
              {g.items.map((i) => {
                const Icon = industryIcons[i.icon];
                return (
                  <li key={i.slug}>
                    <Link href={industryHref(i.slug)} prefetch={false} onClick={onPick} className="group flex items-center gap-3 border-b border-line py-3 transition-colors hover:text-brand">
                      <Icon className="h-4 w-4 shrink-0 text-ink-soft transition-colors group-hover:text-brand" strokeWidth={1.8} />
                      <span className="text-[14px] leading-snug font-medium">{i.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between gap-6 bg-surface px-6 py-4">
        <p className="t-body-sm text-ink-soft"><span className="font-semibold text-ink">Don&apos;t see your industry?</span> The same building blocks adapt to any sector.</p>
        <Link href="/industries" onClick={onPick} className="t-label group inline-flex items-center gap-2 text-brand">
          All industries <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
