import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap", className)}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="slb-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9f6e8" />
            <stop offset="0.55" stopColor="#b5e8da" />
            <stop offset="1" stopColor="#a9d6ee" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#slb-g)" />
        <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="#fff" strokeOpacity="0.8" />
        <path d="M9 20.5c1.4 1.5 3.6 2.4 6 2.4 3.3 0 5.6-1.6 5.6-4 0-5.4-10.6-3.2-10.6-8.2 0-2 1.9-3.5 4.8-3.5 2 0 3.7.6 5 1.7" fill="none" stroke="#1d6b4c" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="23" cy="9" r="2" fill="#3fbf8a" />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
        SLB <span className="font-normal text-ink-soft">Technologies</span>
      </span>
    </span>
  );
}
