import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

// Section title only: no eyebrow label and no side paragraph.
export function SectionHeading({ title, align = "left", light = false, className }: { title: React.ReactNode; align?: "left" | "center"; light?: boolean; className?: string }) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto max-w-3xl text-center", className)}>
      <h2 className={cn("t-h1 max-w-3xl", align === "center" && "mx-auto", light ? "text-white" : "text-ink")}>{title}</h2>
    </Reveal>
  );
}
