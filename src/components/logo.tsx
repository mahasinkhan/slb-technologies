import { cn } from "@/lib/utils";

// SLB Technologies logo artwork (transparent, served from public/brand at three widths).
// tone="light" turns the artwork white for dark backgrounds.
const RATIO = 1713 / 457;

export function Logo({ height = 40, className, tone = "dark" }: { height?: number; className?: string; tone?: "dark" | "light" }) {
  const width = Math.round(height * RATIO);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/slb-logo-400.webp"
      srcSet="/brand/slb-logo-240.webp 240w, /brand/slb-logo-400.webp 400w, /brand/slb-logo-640.webp 640w"
      sizes={`${width}px`}
      width={width}
      height={height}
      alt="SLB Technologies"
      draggable={false}
      className={cn("block h-auto max-w-full shrink-0 select-none", tone === "light" && "brightness-0 invert", className)}
    />
  );
}
