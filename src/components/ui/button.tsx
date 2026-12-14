import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "mint" | "pearl" | "ghost";

const styles: Record<Variant, string> = {
  mint: "btn-mint",
  pearl: "btn-pearl",
  ghost: "text-ink-soft hover:text-ink",
};

export function Button({ href, variant = "mint", className, children, arrow = false }: { href: string; variant?: Variant; className?: string; children: React.ReactNode; arrow?: boolean }) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn("group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium tracking-[-0.01em] transition-all duration-300 hover:-translate-y-0.5", styles[variant], className)}
    >
      {children}
      {arrow && (
        <span className="relative -mr-2 flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/70">
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-5" />
          <ArrowRight className="absolute h-3.5 w-3.5 -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
        </span>
      )}
    </Link>
  );
}

// Small glowing orb used as a CTA icon
export function Orb() {
  return (
    <span className="relative flex h-6 w-6 items-center justify-center">
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-200 via-aqua to-sky blur-[0.5px] transition-transform duration-500 group-hover:scale-110" />
      <span className="absolute inset-0 animate-ping rounded-full bg-aqua/40 [animation-duration:2.4s]" />
      <span className="relative h-2 w-2 rounded-full bg-white" />
    </span>
  );
}
