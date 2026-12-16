import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "tertiary";

const styles: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  outline: "btn-outline",
  "outline-light": "btn-outline-light",
  tertiary: "btn-tertiary",
};

// Square, 51px buttons with label typography (design.md: button-primary / secondary / tertiary).
export function Button({ href, variant = "primary", className, children, arrow = false }: { href: string; variant?: Variant; className?: string; children: React.ReactNode; arrow?: boolean }) {
  const external = href.startsWith("http");
  return (
    <Link href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className={cn("btn", styles[variant], className)}>
      {children}
      {arrow && <ArrowRight className="arrow h-4 w-4" strokeWidth={2.2} />}
    </Link>
  );
}
