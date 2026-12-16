import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TickRuler } from "@/components/ui/tick-ruler";
import { ServiceVisual } from "@/components/service-visual";
import { industryIcons, servicePageIcons } from "@/components/industry-icon";
import { industries, industryHref } from "@/lib/industries";
import { serviceGroups, serviceHref, services, type Service } from "@/lib/services";
import { site } from "@/lib/content";
import { techLogos } from "@/lib/tech-logos";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.intro,
    alternates: { canonical: serviceHref(slug) },
    openGraph: { title: `${s.name} \u2014 ${site.name}`, description: s.intro, url: serviceHref(slug), siteName: site.name, type: "website", locale: "en_GB" },
  };
}

const d = (n: number) => ({ animationDelay: `${n}s` });

/* Capabilities, in one of three layouts so each service page has its own rhythm */
function Capabilities({ s }: { s: Service }) {
  const heading = <>What we deliver in <span className="text-brand">{s.name}</span>.</>;

  if (s.layout === "rows") {
    return (
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <h2 className="t-h1 text-ink">{heading}</h2>
            <p className="t-body-lg mt-5 text-ink-soft">Six things we build again and again, each shaped around your systems and your customers.</p>
          </div>
        </Reveal>
        <ol className="border-t-2 border-ink">
          {s.capabilities.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 0.04}>
                <div className="grid grid-cols-[56px_1fr] gap-4 border-b border-line py-7 sm:grid-cols-[80px_1fr] sm:px-4">
                  <span className="text-[30px] leading-none font-semibold tracking-[-0.04em] text-brand sm:text-[40px]">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[20px] leading-snug font-semibold text-ink">{c.title}</h3>
                    <p className="mt-2 max-w-xl text-[15.5px] leading-[26px] text-ink-soft">{c.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (s.layout === "bento") {
    const [lead, ...rest] = s.capabilities;
    return (
      <>
        <SectionHeading title={heading} />
        <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <div className="relative flex h-full min-h-[320px] flex-col overflow-hidden bg-night p-[26px] text-white md:p-10">
              <div aria-hidden className="absolute -top-20 -right-20 h-56 w-56 border-[28px] border-brand" />
              <span className="t-label-sm text-sky">01 / Core capability</span>
              <h3 className="t-h2 relative mt-auto max-w-md pt-16">{lead.title}</h3>
              <p className="t-body-lg relative mt-4 max-w-md text-white/75">{lead.body}</p>
            </div>
          </Reveal>
          {rest.slice(0, 4).map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.06} className="h-full">
              <div className="bar-hover flex h-full flex-col bg-white p-[26px]">
                <span className="t-label-sm text-brand">{String(i + 2).padStart(2, "0")}</span>
                <h3 className="mt-8 text-[18px] leading-snug font-semibold text-ink">{c.title}</h3>
                <p className="t-body-sm mt-2 text-ink-soft">{c.body}</p>
              </div>
            </Reveal>
          ))}
          {rest.slice(4).map((c, i) => (
            <Reveal key={c.title} className="md:col-span-2 lg:col-span-4">
              <div className="grid gap-4 bg-surface p-[26px] md:grid-cols-[auto_1fr_2fr] md:items-center md:gap-10 md:px-10">
                <span className="t-label-sm text-brand">{String(i + 6).padStart(2, "0")}</span>
                <h3 className="text-[18px] leading-snug font-semibold text-ink">{c.title}</h3>
                <p className="t-body-sm text-ink-soft">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <SectionHeading title={heading} />
      <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {s.capabilities.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 0.06} className="h-full">
            <div className="bar-hover group flex h-full flex-col bg-white p-[26px] transition-colors duration-300 hover:bg-night md:p-8">
              <span className="flex h-11 w-11 items-center justify-center bg-surface text-[13px] font-bold text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-[19px] leading-snug font-semibold text-ink transition-colors duration-300 group-hover:text-white">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-[25px] text-ink-soft transition-colors duration-300 group-hover:text-white/70">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const Icon = servicePageIcons[s.icon];
  const group = serviceGroups.find((g) => g.key === s.group);
  const dark = s.tone === "dark";
  const related = [...services.filter((x) => x.group === s.group && x.slug !== s.slug), ...services.filter((x) => x.group !== s.group)].slice(0, 3);

  const base = site.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        description: s.intro,
        provider: { "@type": "Organization", name: site.name, url: base },
        areaServed: "Worldwide",
        url: `${base}${serviceHref(s.slug)}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Hero: dark or light depending on the service, product visual on the right */}
        <section className={cn("relative -mt-(--header-space) overflow-hidden pt-[calc(var(--header-space)+3rem)] pb-14 md:pt-[calc(var(--header-space)+4.5rem)] md:pb-20", dark ? "bg-night text-white" : "bg-surface text-ink")}>
          <div aria-hidden className={cn("pointer-events-none absolute inset-0 [background-size:26px_26px] [mask-image:linear-gradient(to_right,transparent,#000_70%)]", dark ? "[background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)]" : "[background-image:radial-gradient(rgb(12_40_46/0.09)_1px,transparent_1px)]")} />
          <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="min-w-0">
              <div className="a-fade-up flex items-center gap-3" style={d(0.05)}>
                <span className="flex h-11 w-11 items-center justify-center bg-brand text-white"><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                <span className={cn("t-label", dark ? "text-white/70" : "text-ink-soft")}>{group?.label}</span>
              </div>
              <h1 className="mt-6 text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.06] font-semibold tracking-[-0.025em]">
                <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.1)}>{s.title[0]}</span></span>
                <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block text-brand" style={d(0.2)}>{s.title[1]}</span></span>
              </h1>
              <p className={cn("a-fade-up t-body-lg mt-6 max-w-xl", dark ? "text-white/75" : "text-ink-soft")} style={d(0.35)}>{s.intro}</p>
              <div className="a-fade-up mt-9 flex flex-wrap gap-3" style={d(0.45)}>
                <Button href={`/contact?service=${s.slug}`} arrow>Book a consultation</Button>
                <Button href="/services" variant={dark ? "outline-light" : "outline"}>All services</Button>
              </div>
            </div>
            <div className="a-fade-up min-w-0" style={d(0.3)}>
              <ServiceVisual kind={s.visual} />
            </div>
          </div>
        </section>

        {/* Highlights strip */}
        <section className="border-b border-line">
          <div className="container-x grid md:grid-cols-3">
            {s.highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.06}>
                <div className={cn("py-8 md:px-8", i > 0 ? "border-t border-line md:border-t-0 md:border-l" : "md:pl-0")}>
                  <p className="text-[17px] font-semibold text-ink">{h.label}</p>
                  <p className="mt-1.5 text-[15.5px] leading-[25px] text-ink-soft">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-x"><Capabilities s={s} /></div>
        </section>

        {/* Process on a dark band with a tick ruler */}
        <section className="bg-night py-12 text-white md:py-16">
          <div className="container-x">
            <SectionHeading light title="From first call to live." />
            <TickRuler light className="mt-8" />
            <ol className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {s.process.map((p, k) => (
                <li key={p.title} className="bg-night py-6 pr-6 sm:pl-6 sm:first:pl-0 lg:pr-8">
                  <span className="t-label-sm text-white/45">Step {String(k + 1).padStart(2, "0")}</span>
                  <p className="mt-4 text-[20px] font-semibold">{p.title}</p>
                  <p className="t-body-sm mt-2 text-white/65">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Industry use cases, each linking to its industry page */}
        <section className="bg-surface py-12 md:py-16">
          <div className="container-x">
            <SectionHeading title={<>{s.name} across <span className="text-brand">industries</span>.</>} />
            <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
              {s.useCases.map((u, k) => {
                const ind = industries.find((i) => i.slug === u.industry);
                const I = ind ? industryIcons[ind.icon] : Icon;
                return (
                  <li key={u.title}>
                    <Reveal delay={k * 0.06} className="h-full">
                      <a href={ind ? industryHref(ind.slug) : "/industries"} className="bar-hover group flex h-full flex-col bg-white p-[26px] md:p-8">
                        <div className="flex items-center justify-between">
                          <span className="t-label-sm flex items-center gap-2 text-ink-soft"><I className="h-4 w-4 text-brand" strokeWidth={1.8} />{ind?.name}</span>
                          <ArrowUpRight className="h-4 w-4 text-ink/25 transition-colors group-hover:text-brand" />
                        </div>
                        <h3 className="t-h3 mt-10 text-ink">{u.title}</h3>
                        <p className="mt-2 text-[15px] leading-[25px] text-ink-soft">{u.body}</p>
                      </a>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Deliverables and stack */}
        <section className="py-12 md:py-16">
          <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="t-h2 text-ink">Clear deliverables, owned by you.</h2>
              <ul className="mt-8 border-t-2 border-ink">
                {s.deliverables.map((x) => (
                  <li key={x} className="flex items-center gap-4 border-b border-line py-4 text-[16px] font-medium text-ink">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-brand"><Check className="h-3.5 w-3.5 text-white" strokeWidth={3} /></span>{x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="t-h2 text-ink">Proven tools, chosen for the job.</h2>
              <ul className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
                {s.stack.map((t) => {
                  const logo = techLogos[t];
                  return (
                    <li key={t} style={logo ? ({ "--logo": logo.hex } as React.CSSProperties) : undefined} className="group flex min-h-[72px] items-center gap-3.5 bg-white px-5 py-4 transition-colors hover:bg-surface-soft">
                      {logo && (
                        <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 shrink-0 fill-ink transition-colors duration-300 group-hover:fill-(--logo)">
                          <path d={logo.path} />
                        </svg>
                      )}
                      <span className="text-[14px] font-medium text-ink">{t}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="t-body-sm mt-4 text-ink-soft">Tools are recommended per project, and your code and accounts always stay yours.</p>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line py-12 md:py-16">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <h2 className="t-h1 text-ink">{s.name}, answered.</h2>
            </Reveal>
            <div className="border-t-2 border-ink">
              {s.faqs.map((f, i) => (
                <details key={f.q} name="service-faq" open={i === 0} className="faq-item group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                    <span className="text-[18px] leading-[28px] font-semibold text-ink transition-colors group-open:text-brand">{f.q}</span>
                    <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-ink transition-colors duration-300 group-open:border-brand group-open:bg-brand group-open:text-white">
                      <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" strokeWidth={2} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-7 text-[16px] leading-[28px] text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related services */}
        <section className="bg-surface py-12 md:py-16">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <h2 className="t-h2 text-ink">Related services</h2>
              <Link href="/services" className="t-label inline-flex shrink-0 items-center gap-2 text-brand">All services <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
              {related.map((r) => {
                const RI = servicePageIcons[r.icon];
                return (
                  <li key={r.slug}>
                    <Link href={serviceHref(r.slug)} className="bar-hover group flex h-full flex-col bg-white p-[26px] transition-colors hover:bg-night">
                      <div className="flex items-start justify-between">
                        <span className="flex h-11 w-11 items-center justify-center bg-surface text-brand transition-colors group-hover:bg-brand group-hover:text-white"><RI className="h-5 w-5" strokeWidth={1.8} /></span>
                        <ArrowUpRight className="h-5 w-5 text-ink/25 transition-colors group-hover:text-white" />
                      </div>
                      <p className="mt-8 text-[20px] font-semibold text-ink transition-colors group-hover:text-white">{r.name}</p>
                      <p className="t-body-sm mt-1.5 text-ink-soft transition-colors group-hover:text-white/70">{r.short}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
