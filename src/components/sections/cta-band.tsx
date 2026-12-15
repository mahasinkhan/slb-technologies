import { Button, Orb } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Aurora } from "@/components/ui/aurora";

export function CtaBand() {
  return (
    <section className="py-12 md:py-20">
      <div className="container-x">
        <Reveal>
          <Aurora tone="ocean" speed={0.8} className="hairline rounded-[2rem] px-6 py-24 text-center md:py-32">
            {/* glass ribbons artwork; the aurora colours keep drifting faintly underneath it */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cta-glass.webp"
              alt=""
              aria-hidden
              width={1718}
              height={730}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 -z-1 h-full w-full object-cover opacity-90 select-none"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.55),transparent_65%)]" />
            <div className="relative">
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">Start a project</p>
              <h2 className="font-display mt-5 text-4xl leading-tight text-balance text-ink md:text-6xl">See what we can <span className="italic">build</span> for you</h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">Tell us about your idea or the system you want to improve. We will come back with a clear plan, timeline and price.</p>
              <div className="mt-10 flex justify-center"><Button href="#contact" variant="pearl" arrow className="h-14 pr-4 pl-4 text-base"><Orb /> Book my discovery call</Button></div>
              <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-ink-soft">
                <span className="glass rounded-full px-4 py-1.5">Free 30-minute call</span>
                <span className="glass rounded-full px-4 py-1.5">Fixed-scope proposals</span>
                <span className="glass rounded-full px-4 py-1.5">Reply within one working day</span>
              </div>
            </div>
          </Aurora>
        </Reveal>
      </div>
    </section>
  );
}
