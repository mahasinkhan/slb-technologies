import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/sections/contact";
import { Aurora } from "@/components/ui/aurora";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryCard } from "@/components/industry-card";
import { IndustryDemo } from "@/components/industry-demo";
import { industryIcons, serviceIcons } from "@/components/industry-icon";
import { industries, industryGroups, industryHref, serviceLabels, type ServiceKey } from "@/lib/industries";
import { industryDetails } from "@/lib/industry-details";
import { site } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// Every industry page is built ahead of time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

function load(slug: string) {
  const industry = industries.find((i) => i.slug === slug);
  const detail = industryDetails[slug];
  return industry && detail ? { industry, detail } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = load(slug);
  if (!data) return {};
  const title = `${data.industry.name}: AI agents and automation`;
  return {
    title,
    description: data.detail.intro,
    alternates: { canonical: industryHref(slug) },
    openGraph: { title: `${title} \u2014 ${site.name}`, description: data.detail.intro, url: industryHref(slug), siteName: site.name, type: "website", locale: "en_GB" },
  };
}

const d = (s: number) => ({ animationDelay: `${s}s` });

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { industry, detail } = data;

  const Icon = industryIcons[industry.icon];
  const group = industryGroups.find((g) => g.key === industry.group);
  const services = [...new Set(detail.uses.map((u) => u.service))] as ServiceKey[];
  const related = [
    ...industries.filter((i) => i.group === industry.group && i.slug !== slug),
    ...industries.filter((i) => i.group !== industry.group),
  ].slice(0, 3);

  const base = site.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Industries", item: `${base}/industries` },
          { "@type": "ListItem", position: 3, name: industry.name, item: `${base}${industryHref(slug)}` },
        ],
      },
      {
        "@type": "Service",
        name: `AI agents and automation for ${detail.audience}`,
        serviceType: services.map((s) => serviceLabels[s]),
        description: detail.intro,
        provider: { "@type": "Organization", name: site.name, url: base },
        areaServed: { "@type": "Country", name: "United Kingdom" },
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Hero: copy on the left, an example conversation on the right */}
        <section className="relative overflow-hidden pt-[calc(var(--topbar-h)+7rem)] pb-14 md:pt-[calc(var(--topbar-h)+9rem)] md:pb-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_88%_0%,#e1f4ec_0%,transparent_70%),radial-gradient(45%_40%_at_0%_12%,#eef7fb_0%,transparent_70%)]" />
          <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="hero-fade flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
                <Link href="/" className="transition-colors hover:text-ink">Home</Link>
                <ChevronRight className="h-3.5 w-3.5 text-ink/30" />
                <Link href="/industries" className="transition-colors hover:text-ink">Industries</Link>
                <ChevronRight className="h-3.5 w-3.5 text-ink/30" />
                <span aria-current="page" className="text-ink-soft">{industry.name}</span>
              </nav>
              <div className="hero-fade-up mt-9 flex items-center gap-3" style={d(0.05)}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-brand-700 shadow-soft">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <span className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">{group?.label}</span>
              </div>
              <h1 className="font-display mt-6 text-[clamp(2.5rem,4.2vw,4.6rem)] leading-[1.03] tracking-[-0.03em] text-ink">
                <span className="block overflow-hidden pb-[0.1em]"><span className="hero-rise block" style={d(0.1)}>{detail.title[0]}</span></span>
                <span className="block overflow-hidden pb-[0.1em]"><span className="hero-rise text-soft-gradient block pr-[0.06em] italic" style={d(0.2)}>{detail.title[1]}</span></span>
              </h1>
              <p className="hero-fade-up mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft md:text-[19px]" style={d(0.35)}>{detail.intro}</p>
              <div className="hero-fade-up mt-9 flex flex-wrap items-center gap-3" style={d(0.45)}>
                <Button href="#contact" arrow className="pr-3">Book a discovery call</Button>
                <Button href="/industries" variant="pearl">All industries</Button>
              </div>
              <ul className="hero-fade mt-9 flex flex-wrap gap-2" style={d(0.6)}>
                {services.map((s) => {
                  const S = serviceIcons[s];
                  return (
                    <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-xs text-brand-800">
                      <S className="h-3.5 w-3.5" strokeWidth={1.8} />
                      {serviceLabels[s]}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="hero-slide-in min-w-0" style={d(0.25)}>
              <IndustryDemo demo={detail.demo} tone={industry.tone} audience={detail.audience} />
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-16 md:py-24">
          <div className="container-x">
            <SectionHeading
              label="Where AI helps"
              title={<>What we build for <span className="text-soft-gradient pr-[0.05em] italic">{detail.audience}</span></>}
              body="Shaped around the systems you already use, with your team in control of every decision that matters."
            />
            <ul className="mt-12 grid gap-5 md:grid-cols-2">
              {detail.uses.map((u, k) => {
                const S = serviceIcons[u.service];
                return (
                  <li key={u.title}>
                    <Reveal delay={(k % 2) * 0.08} className="h-full">
                      <article className="hairline group h-full rounded-[1.5rem] bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift md:p-8">
                        <div className="flex items-center justify-between gap-4">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-brand-700 transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-mint">
                            <S className="h-5 w-5" strokeWidth={1.7} />
                          </span>
                          <span className="rounded-full bg-sage px-3 py-1 text-xs text-brand-800">{serviceLabels[u.service]}</span>
                        </div>
                        <h3 className="font-display mt-7 text-[1.7rem] leading-tight text-ink">{u.title}</h3>
                        <p className="mt-2.5 text-[16px] leading-relaxed text-ink-soft">{u.body}</p>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section className="py-10 md:py-16">
          <div className="container-x">
            <Reveal>
              <div className="hairline rounded-[2rem] bg-pearl p-6 shadow-soft md:p-12">
                <div className="grid gap-4 md:grid-cols-[1.3fr_1fr] md:items-end">
                  <div>
                    <Eyebrow className="mb-5">How it works</Eyebrow>
                    <h2 className="font-display text-3xl leading-tight text-ink md:text-[2.6rem]">From first message to <span className="italic">done</span></h2>
                  </div>
                  <p className="text-[16.5px] leading-relaxed text-ink-soft md:ml-auto md:max-w-sm">A typical flow. We adapt every step to your systems and rules during discovery.</p>
                </div>
                <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {detail.flow.map((f, k) => (
                    <li key={f.title} className="relative rounded-2xl bg-white p-6 shadow-soft">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage font-mono text-[12px] text-brand-700">{String(k + 1).padStart(2, "0")}</span>
                      <p className="mt-5 text-[16.5px] font-medium text-ink">{f.title}</p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{f.body}</p>
                      {k < detail.flow.length - 1 && (
                        <span aria-hidden className="absolute top-1/2 -right-5 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-600 shadow-soft lg:flex">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Safeguards */}
        <section className="py-16 md:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <Reveal>
              <Eyebrow className="mb-6">Safeguards</Eyebrow>
              <h2 className="font-display text-4xl leading-[1.08] text-ink md:text-[3.2rem]">Safe, accountable AI for <span className="text-soft-gradient pr-[0.05em] italic">{detail.audience}</span></h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">Every AI feature we ship is tested before launch, works within clear limits and hands over to your people when it matters.</p>
              <div className="mt-8"><Button href="#contact" arrow className="pr-3">Talk to an engineer</Button></div>
            </Reveal>
            <Reveal delay={0.1}>
              <Aurora tone="mint" className="hairline rounded-[1.75rem] p-4 sm:p-6 md:p-8">
                <ul className="relative space-y-3">
                  {[...detail.care, "Tested before launch and monitored after", "You own the code and your data"].map((c) => (
                    <li key={c} className="glass flex items-start gap-3 rounded-2xl px-5 py-4 text-[15.5px] leading-snug text-ink">
                      <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600" strokeWidth={1.8} />
                      {c}
                    </li>
                  ))}
                </ul>
              </Aurora>
            </Reveal>
          </div>
        </section>

        {/* Related industries */}
        <section className="py-10 md:py-16">
          <div className="container-x">
            <Reveal>
              <div className="flex items-end justify-between gap-6">
                <h2 className="font-display text-3xl leading-tight text-ink md:text-[2.6rem]">Related industries</h2>
                <Link href="/industries" className="link-underline shrink-0 text-[15px] text-ink-soft transition-colors hover:text-ink">All industries</Link>
              </div>
            </Reveal>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((r, k) => (
                <li key={r.slug}>
                  <Reveal delay={k * 0.06} className="h-full"><IndustryCard industry={r} /></Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact industry={industry.name} />
      </main>
      <Footer />
    </>
  );
}
