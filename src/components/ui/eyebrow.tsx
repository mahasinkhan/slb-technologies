import { cn } from "@/lib/utils";

// Numbered section label, e.g. "01  Solutions"
export function Eyebrow({ index, children, className, center = false }: { index?: string; children: React.ReactNode; className?: string; center?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-muted uppercase", center && "justify-center", className)}>
      {index && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-[10px] tracking-normal text-brand-700 shadow-soft">{index}</span>}
      <span>{children}</span>
      <span className="h-px w-10 bg-gradient-to-r from-line to-transparent" />
    </p>
  );
}
