import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HeroArtwork, type HeroArt } from "@/components/page-hero";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/ui/reveal";
import { IndustryCard } from "@/components/industry-card";
import { IndustryDemo } from "@/components/industry-demo";
import { industryIcons, serviceIcons } from "@/components/industry-icon";
import { industries, industryHref, serviceLabels, type ServiceKey } from "@/lib/industries";
import { industryDetails } from "@/lib/industry-details";
import { site } from "@/lib/content";
import { serviceHref, serviceKeyToSlug } from "@/lib/services";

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

// Each sector group gets its own hero artwork.
const groupArt: Record<string, HeroArt> = { health: "tide", hospitality: "dawn", property: "streaks", services: "aurora" };

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { industry, detail } = data;

  const Icon = industryIcons[industry.icon];
  const art = groupArt[industry.group] ?? "streaks";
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
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Hero: wide gradient card, copy on the left, an example conversation on the right */}
        <section className="-mt-(--header-space) bg-white pt-[calc(var(--header-space)+6px)] pb-8 md:pb-10">
          <div className="container-wide">
            <div className="relative isolate overflow-hidden text-white">
              <div className="absolute inset-0 -z-10"><HeroArtwork kind={art} /></div>
              <div className="grid items-center gap-10 px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:min-h-[600px] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-20">
                <div className="min-w-0">
                  <span className="a-fade-up flex h-12 w-12 items-center justify-center bg-white/15 ring-1 ring-white/30 backdrop-blur" style={d(0.05)}>
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <h1 className="mt-7 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.15] font-bold tracking-[-0.01em]">
                    <span className="block overflow-hidden pb-[0.06em]"><span className="a-rise block" style={d(0.1)}>{detail.title[0]}</span></span>
                    <span className="block overflow-hidden pb-[0.06em]"><span className="a-rise block" style={d(0.2)}>{detail.title[1]}</span></span>
                  </h1>
                  <p className="a-fade-up mt-6 max-w-xl text-[18px] leading-[1.5] font-light text-white/90" style={d(0.35)}>{detail.intro}</p>
                  <div className="a-fade-up mt-9 flex flex-wrap items-center gap-3" style={d(0.45)}>
                    <Link href={`/contact?industry=${industry.slug}`} className="group inline-flex h-[47px] items-center gap-2.5 bg-[#f2f2f7] px-6 text-[14px] font-medium text-[#14142b] transition-colors hover:bg-white">
                      Book a consultation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link href="/industries" className="inline-flex h-[47px] items-center px-6 text-[14px] font-medium text-white ring-1 ring-white/50 transition-colors hover:bg-white/10">
                      All industries
                    </Link>
                  </div>
                </div>
                <div className="a-fade-up min-w-0" style={d(0.25)}>
                  <IndustryDemo bare demo={detail.demo} tone={industry.tone} audience={detail.audience} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <h2 className="px-1 pt-4 text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em] text-[#14142b]">What we build for {detail.audience}.</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2 2xl:gap-4">
              {detail.uses.map((u, k) => {
                const S = serviceIcons[u.service];
                return (
                  <li key={u.title}>
                    <Reveal delay={(k % 2) * 0.08} className="h-full">
                      <article className="flex h-full flex-col bg-[#f4f5f8] p-7 md:p-9">
                        <span className="flex h-11 w-11 items-center justify-center bg-white text-brand"><S className="h-5 w-5" strokeWidth={1.7} /></span>
                        <h3 className="mt-7 text-[22px] leading-snug font-semibold text-[#14142b]">{u.title}</h3>
                        <p className="mt-3 mb-8 text-[16px] leading-[1.6] text-ink-soft">{u.body}</p>
                        <Link href={serviceHref(serviceKeyToSlug[u.service])} className="group mt-auto flex items-center justify-between border-t border-[#d9d9e6] pt-4 text-[14px] font-medium text-[#14142b]">
                          {serviceLabels[u.service]}
                          <ArrowRight className="h-4 w-4 text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-brand" />
                        </Link>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="bg-[#0b1a1e] px-6 py-12 text-white sm:px-10 md:px-16 md:py-14 lg:px-20">
              <h2 className="text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em]">From first message to done.</h2>
              <ol className="mt-10 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
                {detail.flow.map((f, k) => (
                  <li key={f.title} className="bg-[#0b1a1e] py-6 pr-6 sm:p-7 sm:first:pl-0">
                    <span className="text-[40px] leading-none font-semibold tracking-[-0.04em] text-sky">{String(k + 1).padStart(2, "0")}</span>
                    <p className="mt-6 text-[18px] font-semibold">{f.title}</p>
                    <p className="mt-2 text-[15px] leading-[1.55] text-white/65">{f.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Safeguards */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="grid gap-10 border border-[#d9d9e6] px-6 py-12 sm:px-10 md:px-16 md:py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20 lg:px-20">
              <Reveal>
                <h2 className="text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em] text-[#14142b]">Safe, accountable AI for {detail.audience}.</h2>
                <p className="mt-5 max-w-lg text-[18px] leading-[1.5] font-light text-ink-soft">Every AI feature we ship is tested before launch, works within clear limits and hands over to your people when it matters.</p>
                <Link href={`/contact?industry=${industry.slug}`} className="group mt-8 inline-flex h-[47px] items-center gap-2.5 bg-[#14142b] px-6 text-[14px] font-medium text-white transition-colors hover:bg-brand">
                  Book a consultation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
              <Reveal delay={0.1}>
                <ul>
                  {[...detail.care, "Tested before launch and monitored after", "You own the code and your data"].map((c) => (
                    <li key={c} className="flex items-start gap-4 border-b border-[#d9d9e6] py-4 text-[16px] leading-snug text-[#14142b] first:pt-0">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} />
                      {c}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Related industries */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="flex items-end justify-between gap-6 px-1">
              <h2 className="text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em] text-[#14142b]">Related industries</h2>
              <Link href="/industries" className="group inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-[#14142b] hover:text-brand">All industries <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
            <ul className="mt-6 grid gap-3 md:grid-cols-3 2xl:gap-4">
              {related.map((r, k) => (
                <li key={r.slug}><Reveal delay={k * 0.06} className="h-full"><IndustryCard industry={r} soft /></Reveal></li>
              ))}
            </ul>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
