import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand() {
  return (
    <section className="py-10 md:py-14">
      <div className="container-x">
      <div className="relative isolate overflow-hidden bg-brand text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/cta-glass.webp" alt="" aria-hidden width={1718} height={730} loading="lazy" decoding="async" draggable={false} className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-25 mix-blend-multiply grayscale select-none" />
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-1/3 bg-brand-deep lg:block" />
      <div className="grid gap-10 px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:grid-cols-[2fr_1fr] lg:items-center">
        <Reveal>
          <h2 className="t-display max-w-3xl">See what we can build for you.</h2>
          <p className="t-body-lg mt-6 max-w-xl text-white/85">Tell us about your idea or the system you want to improve. We will come back with a clear plan, timeline and price.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:pl-10">
          <a href="/contact" className="btn btn-secondary w-full sm:w-auto">Book a consultation <ArrowRight className="arrow h-4 w-4" /></a>
          <ul className="mt-8 space-y-3 text-[15px] text-white/90">
            {["Free 30-minute call", "Fixed-scope proposals", "Reply within one working day"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span aria-hidden className="h-2 w-2 bg-white" />{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
      </div>
      </div>
    </section>
  );
}
