import type { ReactNode } from "react";
import { ShowcaseVideo } from "@/components/showcase-video";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

// Showreel, in the HCLTech editorial layout: a tall portrait clip on the left, the heading
// centred above two landscape clips on the right. The three files live in public/videos.
export function Showreel({
  title = <>See our work <span className="text-brand">in action.</span></>,
  body = "Engineers designing, building and running software and AI for businesses around the world.",
  wide = false,
  className,
}: { title?: ReactNode; body?: string; wide?: boolean; className?: string }) {
  return (
    <section className={cn("bg-[linear-gradient(180deg,#e6f2ec_0%,#fbfcfa_100%)] py-12 md:py-16", className)}>
      <div className={cn(wide ? "container-wide" : "container-x", "grid gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]")}>
        <Reveal className="lg:row-span-2">
          <ShowcaseVideo cover focus="50% 35%" src="/videos/it-2.mp4" label="Developer reviewing code" className="aspect-[4/5] h-full lg:aspect-auto lg:min-h-[560px]" />
        </Reveal>
        <Reveal delay={0.06} className="order-first flex flex-col items-center justify-center px-2 py-6 text-center lg:order-none lg:col-span-2 lg:py-10">
          <h2 className="t-h1 max-w-2xl text-ink">{title}</h2>
          <p className="t-body-lg mt-4 max-w-xl text-ink-soft">{body}</p>
          <Button href="/contact" arrow className="mt-7">Book a consultation</Button>
        </Reveal>
        <Reveal delay={0.12}>
          <ShowcaseVideo cover src="/videos/it-1.mp4" label="Building software on a laptop" className="aspect-video" />
        </Reveal>
        <Reveal delay={0.18}>
          <ShowcaseVideo cover focus="60% 50%" src="/videos/it-3.mp4" label="Engineer working across monitors" className="aspect-video" />
        </Reveal>
      </div>
    </section>
  );
}
