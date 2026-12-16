import { cn } from "@/lib/utils";

// Tick ruler divider (SL Brothers design system): fine ticks with a taller one every fifth.
export function TickRuler({ light = false, className }: { light?: boolean; className?: string }) {
  const c = light ? "rgb(255 255 255 / 0.3)" : "rgb(12 40 46 / 0.28)";
  const strong = light ? "rgb(255 255 255 / 0.5)" : "rgb(12 40 46 / 0.5)";
  return (
    <div aria-hidden className={cn("relative h-3 w-full", className)}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: light ? "rgb(255 255 255 / 0.15)" : "var(--color-line)" }} />
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_0_50%,transparent_50%)]" style={{ backgroundImage: `repeating-linear-gradient(90deg, ${c} 0 1px, transparent 1px 12px)` }} />
      <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(90deg, ${strong} 0 1px, transparent 1px 60px)` }} />
    </div>
  );
}
