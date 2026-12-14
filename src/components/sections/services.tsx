import {
  Cloud, Code2, Database, Headphones, LayoutTemplate, Lightbulb, MessageSquareText, ShieldCheck,
  ShoppingBag, Smartphone, Sparkles, Users, type LucideIcon,
} from "lucide-react";
import { aiServices, itServices } from "@/lib/content";
import { Aurora } from "@/components/ui/aurora";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceVisual } from "./services-visuals";

const tones = { agents: "ocean", voice: "mint", whatsapp: "forest", leads: "ocean" } as const;

const icons: Record<(typeof itServices)[number]["icon"], LucideIcon> = {
  web: LayoutTemplate, mobile: Smartphone, custom: Code2, chat: MessageSquareText, strategy: Lightbulb, cloud: Cloud,
  security: ShieldCheck, data: Database, design: Sparkles, support: Headphones, team: Users, ecommerce: ShoppingBag,
};

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="01"
          label="Services"
          title={<>AI that works for your business, <span className="text-soft-gradient pr-[0.05em] italic">around the clock</span></>}
          body="Agents, voice and WhatsApp automation that save hours every day, alongside the software and IT expertise to run it all."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {aiServices.map((s, i) => {
            return (
              <Reveal key={s.key} delay={(i % 2) * 0.08}>
                <article className="group">
                  <Aurora tone={tones[s.key]} className="hairline h-[300px] rounded-[1.5rem] transition-transform duration-700 group-hover:scale-[1.01] md:h-[340px]">
                    <ServiceVisual kind={s.key} />
                  </Aurora>
                  <div className="mt-6 px-1">
                    <h3 className="font-display text-[1.9rem] leading-tight text-ink">{s.title}</h3>
                    <p className="mt-2.5 max-w-lg text-[16.5px] leading-relaxed text-ink-soft">{s.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.tags.map((t) => <li key={t} className="rounded-full bg-sage px-3 py-1 text-xs text-brand-800">{t}</li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-24">
          <div className="hairline rounded-[2rem] bg-pearl p-6 shadow-soft md:p-10">
            <div className="grid gap-4 md:grid-cols-[1.3fr_1fr] md:items-end">
              <h3 className="font-display text-3xl leading-tight md:text-[2.6rem]">Software &amp; IT consultancy</h3>
              <p className="text-[16.5px] leading-relaxed text-ink-soft md:ml-auto md:max-w-sm">Everything around your AI: the apps, cloud, security and support to run it well.</p>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {itServices.map((s, i) => {
                const Icon = icons[s.icon];
                return (
                  <Reveal key={s.title} delay={(i % 4) * 0.05}>
                    <div className="hairline group h-full rounded-2xl bg-white p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-[#f2faf6] hover:shadow-lift">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-brand-700 transition-all duration-500 group-hover:bg-mint group-hover:rotate-[-6deg]"><Icon className="h-[18px] w-[18px]" strokeWidth={1.7} /></span>
                      <p className="mt-4 text-[15px] font-medium text-ink">{s.title}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
