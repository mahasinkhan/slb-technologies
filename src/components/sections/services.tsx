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
          <Link href={serviceHref(featured.slug)} className="group grid border border-line bg-surface text-ink lg:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col p-[26px] md:p-10">
              <span className="t-label-sm flex items-center gap-3 text-brand"><span className="flex h-9 w-9 items-center justify-center icon-tile"><FI className="h-4 w-4" /></span>Featured service</span>
              <h3 className="t-h1 mt-10">{featured.name}</h3>
              <p className="t-body-lg mt-4 max-w-md text-ink-soft">{featured.intro}</p>
              <span className="t-label mt-auto inline-flex items-center gap-2 pt-10 text-ink">Explore {featured.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
            <ServiceVisual kind={featured.visual} caption={false} />
          </Link>
        </Reveal>

        <div className="grid gap-px border-x border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((s, i) => {
            const I = servicePageIcons[s.icon];
            return (
              <Reveal key={s.slug} delay={(i % 4) * 0.05} className="h-full">
                <Link href={serviceHref(s.slug)} className="bar-hover group flex h-full min-h-[250px] flex-col bg-white p-[26px] transition-colors duration-300 hover:bg-surface">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center transition-colors duration-300 group-hover:icon-tile-hot icon-tile"><I className="h-5 w-5" strokeWidth={1.7} /></span>
                    <span className="text-[13px] font-bold text-ink/25 transition-colors">{String(i + 2).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-auto pt-10 text-[19px] leading-snug font-semibold text-ink transition-colors duration-300 group-hover:text-brand">{s.name}</h3>
                  <p className="t-body-sm mt-1.5 text-ink-soft transition-colors duration-300">{s.short}</p>
                  <ArrowUpRight className="mt-5 h-4 w-4 text-ink/30 transition-colors group-hover:text-brand" />
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={0.15} className="h-full">
            <Link href="/services" className="group flex h-full min-h-[250px] flex-col justify-between accent-panel p-[26px] transition-colors hover:accent-panel-hot">
              <span className="t-label-sm text-brand">Overview</span>
              <span>
                <span className="block text-[19px] font-semibold">All services</span>
                <span className="t-body-sm mt-1.5 block text-ink-soft">Compare every service side by side.</span>
                <ArrowRight className="mt-5 h-5 w-5 text-brand transition-transform group-hover:translate-x-1" />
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
                  <span className="flex h-10 w-10 items-center justify-center icon-tile"><Icon className="h-[18px] w-[18px]" strokeWidth={1.7} /></span>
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
