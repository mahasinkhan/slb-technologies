import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Cloud, Code2, Database, Headphones, Lightbulb, MessageSquareText, ShieldCheck, ShoppingBag,
  Sparkles, Users, type LucideIcon,
} from "lucide-react";
import { itServices } from "@/lib/content";
import { serviceHref, services } from "@/lib/services";
import { servicePageIcons } from "@/components/industry-icon";
import { ServiceVisual } from "@/components/service-visual";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

// Supporting expertise (web and mobile apps have their own service pages, so they are left out here)
const supportIcons: Partial<Record<(typeof itServices)[number]["icon"], LucideIcon>> = {
  custom: Code2, chat: MessageSquareText, strategy: Lightbulb, cloud: Cloud, security: ShieldCheck, data: Database,
  design: Sparkles, support: Headphones, team: Users, ecommerce: ShoppingBag,
};
const supporting = itServices.filter((s) => supportIcons[s.icon]);

export function Services() {
  const [featured, ...rest] = services;
  const FI = servicePageIcons[featured.icon];
  return (
    <section id="services" className="py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          title={<>AI and software, <span className="text-brand">built to work together.</span></>}
        />

        {/* Featured service with its product visual, then the other seven */}
        <Reveal className="mt-8">
          <Link href={serviceHref(featured.slug)} className="group grid border border-line bg-night text-white lg:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col p-[26px] md:p-10">
              <span className="t-label-sm flex items-center gap-3 text-sky"><span className="flex h-9 w-9 items-center justify-center bg-brand text-white"><FI className="h-4 w-4" /></span>Featured service</span>
              <h3 className="t-h1 mt-10">{featured.name}</h3>
              <p className="t-body-lg mt-4 max-w-md text-white/75">{featured.intro}</p>
              <span className="t-label mt-auto inline-flex items-center gap-2 pt-10 text-white">Explore {featured.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
            <ServiceVisual kind={featured.visual} caption={false} />
          </Link>
        </Reveal>

        <div className="grid gap-px border-x border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((s, i) => {
            const I = servicePageIcons[s.icon];
            return (
              <Reveal key={s.slug} delay={(i % 4) * 0.05} className="h-full">
                <Link href={serviceHref(s.slug)} className="bar-hover group flex h-full min-h-[250px] flex-col bg-white p-[26px] transition-colors duration-300 hover:bg-night">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white"><I className="h-5 w-5" strokeWidth={1.7} /></span>
                    <span className="text-[13px] font-bold text-ink/25 transition-colors group-hover:text-white/30">{String(i + 2).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-auto pt-10 text-[19px] leading-snug font-semibold text-ink transition-colors duration-300 group-hover:text-white">{s.name}</h3>
                  <p className="t-body-sm mt-1.5 text-ink-soft transition-colors duration-300 group-hover:text-white/70">{s.short}</p>
                  <ArrowUpRight className="mt-5 h-4 w-4 text-ink/30 transition-colors group-hover:text-brand" />
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={0.15} className="h-full">
            <Link href="/services" className="group flex h-full min-h-[250px] flex-col justify-between bg-brand p-[26px] text-white transition-colors hover:bg-brand-deep">
              <span className="t-label-sm text-white/75">Overview</span>
              <span>
                <span className="block text-[19px] font-semibold">All services</span>
                <span className="t-body-sm mt-1.5 block text-white/80">Compare every service side by side.</span>
                <ArrowRight className="mt-5 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Supporting expertise */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2.2fr]">
          <Reveal>
            <h3 className="t-h2 text-ink">Everything around it.</h3>
            <p className="t-body-lg mt-4 text-ink-soft">The engineering, cloud, security and support that keep the main services running well.</p>
          </Reveal>
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {supporting.map((s) => {
              const Icon = supportIcons[s.icon]!;
              return (
                <div key={s.title} className="bg-white p-5">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.7} />
                  <p className="mt-4 text-[14.5px] leading-snug font-semibold text-ink">{s.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
