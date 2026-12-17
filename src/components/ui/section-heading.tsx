import { Reveal } from "./reveal";
import { Eyebrow } from "./eyebrow";
import { cn } from "@/lib/utils";

export function SectionHeading({ index, label, title, body, align = "split", className }: { index?: string; label?: string; title: React.ReactNode; body?: string; align?: "split" | "center"; className?: string }) {
  if (align === "center") {
    return (
      <Reveal className={cn("mx-auto max-w-3xl text-center", className)}>
        {label && <Eyebrow index={index} center className="mb-6">{label}</Eyebrow>}
        <h2 className="font-display text-4xl leading-[1.08] text-ink md:text-[3.4rem]">{title}</h2>
        {body && <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{body}</p>}
      </Reveal>
    );
  }
  return (
    <div className={className}>
      {label && <Reveal><Eyebrow index={index} className="mb-6">{label}</Eyebrow></Reveal>}
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
        <Reveal><h2 className="font-display max-w-xl text-4xl leading-[1.08] text-ink md:text-[3.2rem]">{title}</h2></Reveal>
        {body && <Reveal delay={0.1}><p className="text-lg leading-relaxed text-ink-soft md:ml-auto md:max-w-md">{body}</p></Reveal>}
      </div>
    </div>
  );
}
