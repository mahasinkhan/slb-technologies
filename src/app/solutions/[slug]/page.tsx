import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/ui/reveal";
import { HeroArtwork } from "@/components/page-hero";
import { servicePageIcons } from "@/components/industry-icon";
import { solutionIcons } from "@/components/solution-icon";
import { solutionHref, solutions } from "@/lib/solutions";
import { serviceHref, services } from "@/lib/services";
import { site } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// Every solution page is built ahead of time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.name}: ${s.title[0].replace(/,$/, "")} ${s.title[1]}`;
  return {
    title,
    description: s.intro,
    alternates: { canonical: solutionHref(slug) },
    openGraph: { title: `${title} \u2014 ${site.name}`, description: s.intro, url: solutionHref(slug), siteName: site.name, type: "website", locale: "en_GB" },
  };
}

const d = (s: number) => ({ animationDelay: `${s}s` });
// Fill the row whatever the number of service cards
const cols: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-3 xl:grid-cols-5" };
const h2 = "text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em] text-ink";

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();

  const Icon = solutionIcons[s.icon];
  const offered = s.services.map((k) => services.find((x) => x.slug === k)).filter((x): x is (typeof services)[number] => Boolean(x));
  const others = solutions.filter((x) => x.slug !== s.slug);
  const contactHref = `/contact?solution=${s.slug}`;

  const base = site.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Solutions", item: `${base}/solutions` },
          { "@type": "ListItem", position: 3, name: s.name, item: `${base}${solutionHref(s.slug)}` },
        ],
      },
      { "@type": "Service", name: `Software and AI for ${s.name.toLowerCase()}`, description: s.intro, provider: { "@type": "Organization", name: site.name, url: base }, areaServed: "Worldwide" },
      { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Hero: the promise on the left, the before / after on the right */}
        <section className="-mt-(--header-space) bg-white pt-[calc(var(--header-space)+6px)] pb-8 md:pb-10">
          <div className="container-wide">
            <div className="relative isolate overflow-hidden border border-line text-ink">
              <div className="absolute inset-0 -z-10"><HeroArtwork kind={s.art} /></div>
              <div className="grid items-center gap-10 px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:min-h-[600px] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-20">
                <div className="min-w-0">
                  <span className="a-fade-up inline-flex items-center gap-3 text-[14px] font-medium text-brand-deep" style={d(0.05)}>
                    <span className="flex h-10 w-10 items-center justify-center icon-tile"><Icon className="h-5 w-5" strokeWidth={1.7} /></span>
                    For {s.name.toLowerCase()}
                  </span>
                  <h1 className="mt-7 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.15] font-bold tracking-[-0.01em]">
                    <span className="block overflow-hidden pb-[0.06em]"><span className="a-rise block" style={d(0.1)}>{s.title[0]}</span></span>
                    <span className="block overflow-hidden pb-[0.06em]"><span className="a-rise block text-highlight" style={d(0.2)}>{s.title[1]}</span></span>
                  </h1>
                  <p className="a-fade-up mt-6 max-w-xl text-[18px] leading-[1.5] text-ink-soft" style={d(0.35)}>{s.intro}</p>
                  <div className="a-fade-up mt-9 flex flex-wrap items-center gap-3" style={d(0.45)}>
                    <Link href={contactHref} className="btn btn-primary group">Book a consultation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                    <Link href="/solutions" className="btn btn-outline">All solutions</Link>
                  </div>
                </div>

                <div className="a-fade-up min-w-0" style={d(0.25)}>
                  <div className="mx-auto max-w-[480px] border border-line bg-white shadow-[0_30px_60px_-34px_rgb(6_60_40/0.45)]">
                    <div className="border-b border-line px-6 py-5">
                      <p className="text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">Before</p>
                      <ul className="mt-3 space-y-2.5">
                        {s.problems.map((p) => (
                          <li key={p.problem} className="flex items-start gap-3 text-[14.5px] text-ink-soft">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#f3eeee] text-[#b5524a]"><X className="h-3 w-3" strokeWidth={3} /></span>
                            {p.problem}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-sage/60 px-6 py-5">
                      <p className="text-[12px] font-semibold tracking-[0.08em] text-brand uppercase">After</p>
                      <ul className="mt-3 space-y-2.5">
                        {s.problems.map((p, k) => (
                          <li key={p.after} className="demo-pop flex items-start gap-3 text-[14.5px] font-medium text-ink" style={{ animationDelay: `${0.7 + k * 0.25}s` }}>
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-brand text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>
                            {p.after}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problems and how we solve them */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <h2 className={`${h2} px-1 pt-4`}>The problems we solve for {s.name.toLowerCase()}.</h2>
            <ol className="mt-6 border-t border-line">
              {s.problems.map((p, k) => (
                <li key={p.problem}>
                  <Reveal delay={k * 0.05}>
                    <div className="grid gap-6 border-b border-line px-1 py-8 md:grid-cols-[64px_1fr_1fr] md:gap-10 md:py-10 lg:px-6">
                      <span className="text-[15px] font-semibold text-muted">{String(k + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">The problem</p>
                        <h3 className="mt-2 text-[22px] leading-snug font-semibold text-ink">{p.problem}</h3>
                        <p className="mt-2 max-w-md text-[16px] leading-[1.6] text-ink-soft">{p.pain}</p>
                      </div>
                      <div className="bg-sage/60 p-6 md:p-7">
                        <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.08em] text-brand uppercase"><Check className="h-3.5 w-3.5" strokeWidth={3} />How we solve it</p>
                        <p className="mt-3 text-[16.5px] leading-[1.6] text-ink">{p.solution}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What we build */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <h2 className={`${h2} px-1`}>What we build for you.</h2>
            <ul className={`mt-6 grid gap-3 sm:grid-cols-2 2xl:gap-4 ${cols[offered.length] ?? "lg:grid-cols-3 xl:grid-cols-5"}`}>
              {offered.map((x, k) => {
                const SI = servicePageIcons[x.icon];
                return (
                  <li key={x.slug}>
                    <Reveal delay={k * 0.05} className="h-full">
                      <Link href={serviceHref(x.slug)} className="group flex h-full flex-col border border-transparent bg-sage/60 p-7 transition-all duration-300 hover:border-line hover:bg-white hover:shadow-[0_18px_40px_-24px_rgb(6_60_40/0.35)]">
                        <span className="flex h-11 w-11 items-center justify-center transition-colors duration-300 group-hover:icon-tile-hot icon-tile"><SI className="h-5 w-5" strokeWidth={1.7} /></span>
                        <p className="mt-8 text-[19px] leading-snug font-semibold text-ink">{x.name}</p>
                        <p className="mt-2 mb-8 text-[15px] leading-[1.5] text-ink-soft">{x.short}</p>
                        <span className="mt-auto flex items-center justify-between border-t border-line pt-4 text-[14px] font-medium text-ink">
                          Explore <ArrowRight className="h-4 w-4 text-ink/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand" />
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* How we work, then what you get */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="grid gap-px border border-line bg-line lg:grid-cols-[2fr_1fr]">
              <div className="bg-white px-6 py-10 sm:px-10 md:px-14 md:py-12">
                <h2 className={h2}>How we work together.</h2>
                <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                  {s.steps.map((st, k) => (
                    <li key={st.title}>
                      <span className="text-[36px] leading-none font-semibold tracking-[-0.04em] text-brand-soft">{String(k + 1).padStart(2, "0")}</span>
                      <p className="mt-5 text-[18px] font-semibold text-ink">{st.title}</p>
                      <p className="mt-2 text-[15px] leading-[1.55] text-ink-soft">{st.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-surface px-6 py-10 sm:px-10 md:px-12 md:py-12">
                <h2 className={h2}>What you get.</h2>
                <ul className="mt-8 space-y-4">
                  {s.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 border-b border-line pb-4 text-[16px] font-medium text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-brand text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>
                      {o}
                    </li>
                  ))}
                </ul>
                <Link href={contactHref} className="btn btn-primary group mt-8">Book a consultation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </div>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="grid gap-8 border border-line px-6 py-10 sm:px-10 md:px-14 md:py-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <h2 className={h2}>Questions from {s.name.toLowerCase()}.</h2>
              <div className="border-t border-line">
                {s.faqs.map((f, i) => (
                  <details key={f.q} name="solution-faq" open={i === 0} className="faq-item group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="text-[22px] leading-none font-normal text-brand transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="max-w-2xl pb-6 text-[16px] leading-[1.6] text-ink-soft">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Other solutions */}
        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="flex items-end justify-between gap-6 px-1">
              <h2 className={h2}>Other solutions</h2>
              <Link href="/solutions" className="group inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-ink hover:text-brand">All solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
            <ul className="mt-6 grid gap-3 md:grid-cols-2 2xl:gap-4">
              {others.map((o) => {
                const OI = solutionIcons[o.icon];
                return (
                  <li key={o.slug}>
                    <Link href={solutionHref(o.slug)} className="group flex h-full items-center gap-6 border border-transparent bg-sage/60 p-7 transition-all duration-300 hover:border-line hover:bg-white">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center transition-colors group-hover:icon-tile-hot icon-tile"><OI className="h-5 w-5" strokeWidth={1.7} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[20px] font-semibold text-ink">{o.name}</span>
                        <span className="mt-1 block text-[15px] text-ink-soft">{o.short}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-brand" />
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
