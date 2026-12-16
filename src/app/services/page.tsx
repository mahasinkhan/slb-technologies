import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { PageHero } from "@/components/page-hero";
import { PromisePanels } from "@/components/promise-panels";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ShowcaseVideo } from "@/components/showcase-video";
import { ServiceVisual } from "@/components/service-visual";
import { servicePageIcons } from "@/components/industry-icon";
import { serviceHref, services, servicesByGroup } from "@/lib/services";
import { itServices, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const description =
  "Agentic AI, AI voice agents, WhatsApp automation, AI lead generation, web applications, mobile apps, CRM development and SEO, designed, built and supported from London for clients worldwide.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `Services \u2014 ${site.name}`, description, url: "/services", siteName: site.name, type: "website", locale: "en_GB" },
};


// Smaller services that sit around the main ones (web and mobile have their own pages)
const alsoOffered = itServices.filter((s) => s.icon !== "web" && s.icon !== "mobile");

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="top">
        <PageHero
          arts={["streaks", "aurora", "tide", "dawn"]}
          slides={[
            { key: "overview", label: "Overview", title: ["AI and software,", "built to work together."], body: "Agents that run whole workflows, and the web apps, mobile apps, CRM and search visibility around them, designed, built and supported in one place.", cta: { label: "Book a consultation", href: "/contact" } },
            { key: "ai", label: "AI & Automation", title: ["Agents that do", "the real work."], body: "Agentic AI, voice agents and WhatsApp automation that read, decide and act across your tools, with a person signing off where it matters.", cta: { label: "Explore Agentic AI", href: "/services/agentic-ai" } },
            { key: "software", label: "Software & Platforms", title: ["Web, mobile and CRM,", "built to scale."], body: "Customer portals, SaaS products, iOS and Android apps and CRM systems shaped around how your business actually works.", cta: { label: "Explore web applications", href: "/services/web-applications" } },
            { key: "growth", label: "Growth & Visibility", title: ["Be found.", "Win more pipeline."], body: "AI-assisted lead generation and engineering-led SEO that bring the right buyers to you and into your CRM.", cta: { label: "Explore lead generation", href: "/services/ai-lead-generation" } },
          ]}
        />

        {/* Showreel, in the HCLTech editorial layout: a tall portrait clip on the left, the heading
            centred above two landscape clips on the right. Files live in public/videos. */}
        <section className="bg-[linear-gradient(180deg,#e6f2f6_0%,#f6fbfd_100%)] py-12 md:py-16">
          <div className="container-x grid gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
            <Reveal className="lg:row-span-2">
              <ShowcaseVideo cover focus="50% 35%" src="/videos/it-2.mp4" label="Developer reviewing code" className="aspect-[4/5] h-full lg:aspect-auto lg:min-h-[560px]" />
            </Reveal>
            <Reveal delay={0.06} className="order-first flex flex-col items-center justify-center px-2 py-6 text-center lg:order-none lg:col-span-2 lg:py-10">
              <h2 className="t-h1 max-w-2xl text-ink">See our work <span className="text-brand">in action.</span></h2>
              <p className="t-body-lg mt-4 max-w-xl text-ink-soft">Engineers designing, building and running software and AI for businesses around the world.</p>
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

        {/* What every engagement includes */}
        <section className="py-12 md:py-16">
          <div className="container-x">
            <Reveal><h2 className="t-h1 text-ink">What you can <span className="text-brand">count on.</span></h2></Reveal>
            <div className="mt-8">
              <PromisePanels
                items={[
                  { title: "Fixed-scope proposals", body: "After a short discovery call you get a clear scope, timeline and price, so there are no surprises." },
                  { title: "Working software every week", body: "You see real progress every week, not just at the end, and can steer as we go." },
                  { title: "You own everything", body: "Code, accounts and data live in your repositories and accounts from day one." },
                  { title: "Safe, accountable AI", body: "Evaluation, guardrails and human approval wherever money, data or reputation is at stake." },
                  { title: "Support after launch", body: "We monitor, maintain and improve what we build, for as long as you need." },
                ]}
              />
            </div>
          </div>
        </section>

        {servicesByGroup.map((g, gi) => (
          <section key={g.key} className={cn("py-12 md:py-16", gi % 2 === 1 && "bg-surface")}>
            <div className="container-x">
              <Reveal>
                <div className="border-b-2 border-ink pb-6">
                  <h2 className="t-h1 text-ink">{g.label}</h2>
                </div>
              </Reveal>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {g.items.map((s, i) => {
                  const I = servicePageIcons[s.icon];
                  const wide = g.items.length % 2 === 1 && i === g.items.length - 1;
                  return (
                    <Reveal key={s.slug} delay={i * 0.06} className={cn("h-full", wide && "lg:col-span-2")}>
                      <article id={s.slug} className={cn("group flex h-full scroll-mt-32 flex-col border border-line bg-white", wide && "lg:grid lg:grid-cols-2")}>
                        <Link href={serviceHref(s.slug)} tabIndex={-1} aria-hidden className="block overflow-hidden">
                          <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                            <ServiceVisual kind={s.visual} caption={false} />
                          </div>
                        </Link>
                        <div className="flex flex-1 flex-col p-[26px] md:p-8">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center bg-brand text-white"><I className="h-4 w-4" strokeWidth={1.8} /></span>
                            <h3 className="t-h3 text-ink">{s.name}</h3>
                          </div>
                          <p className="mt-4 text-[15.5px] leading-[26px] text-ink-soft">{s.intro}</p>
                          <ul className="mt-6 border-t border-line">
                            {s.capabilities.slice(0, 3).map((c) => (
                              <li key={c.title} className="flex items-center gap-3 border-b border-line py-3 text-[14px] font-medium text-ink"><span className="h-1.5 w-1.5 shrink-0 bg-brand" />{c.title}</li>
                            ))}
                          </ul>
                          <Link href={serviceHref(s.slug)} className="t-label mt-auto inline-flex items-center gap-2 pt-8 text-brand">
                            Explore {s.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        {/* Supporting expertise */}
        <section className="bg-night py-12 text-white md:py-16">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <h2 className="t-h1">Everything around it.</h2>
              <p className="t-body-lg mt-4 text-white/70">The engineering, cloud, security and support that keep the main services running well.</p>
            </Reveal>
            <ul className="grid gap-px bg-white/10 sm:grid-cols-2">
              {alsoOffered.map((s) => (
                <li key={s.title} className="flex items-start justify-between gap-4 bg-night p-6">
                  <span>
                    <span className="block text-[16px] font-semibold">{s.title}</span>
                    <span className="t-body-sm mt-1 block text-white/60">{s.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
