"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, Code2, Globe } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

// The only interactive part of "How we work": a release that flips between Testing and Approved.
export function BuildScene() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setOk((v) => !v), 2600);
    return () => clearInterval(id);
  }, [inView]);
  return (
    <div ref={ref} className="absolute inset-0">
      <div className="glass absolute top-[18%] left-[7%] h-[62%] w-[34%] rounded-2xl opacity-70">
        <span className="chip absolute bottom-6 left-4 !bg-white/80 !py-1 !text-[11px] !text-ink/60"><span className="h-2 w-2 rounded-full border border-ink/40" />Draft</span>
      </div>
      <div className="glass absolute top-[16%] right-[8%] h-[30%] w-[26%] rounded-2xl opacity-70">
        <span className="chip absolute top-4 left-4 !bg-white/80 !py-1 !text-[11px] !text-ink/60"><span className="h-2 w-2 rounded-full bg-butter" />In review</span>
      </div>
      <motion.div animate={{ y: ok ? -6 : 0 }} transition={{ duration: 0.8, ease }} className={`glass absolute top-[10%] left-[28%] h-[78%] w-[44%] rounded-2xl border-2 p-3 transition-colors duration-700 ${ok ? "!border-brand-300" : "!border-white/80"}`}>
        <div className="h-[55%] rounded-xl bg-white/60 p-4"><Code2 className="h-5 w-5 text-ink/40" /></div>
        <div className="mt-4 flex justify-end gap-2">
          <AnimatePresence mode="wait">
            <motion.span key={String(ok)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="chip !text-xs">
              <span className={`h-2.5 w-2.5 rounded-full ${ok ? "bg-brand-300" : "bg-butter"}`} />{ok ? "Approved" : "Testing"}
            </motion.span>
          </AnimatePresence>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow"><Globe className="h-4 w-4 text-brand-700" /></span>
        </div>
        <AnimatePresence>
          {ok && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="absolute bottom-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-brand-200 text-brand-900 shadow-soft">
              <Check className="h-5 w-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
