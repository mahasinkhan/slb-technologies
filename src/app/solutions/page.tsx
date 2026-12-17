import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { solutionIcons } from "@/components/solution-icon";
import { solutionHref, solutions } from "@/lib/solutions";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions for startups, growing businesses and enterprises",
  description: "Software and AI for every stage of a business: launch a product, automate operations or add AI to the systems you already run.",
  alternates: { canonical: "/solutions" },
  openGraph: { title: `Solutions \u2014 ${site.name}`, url: "/solutions", siteName: site.name, type: "website", locale: "en_GB" },
};

const h2 = "text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em] text-ink";

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main id="top">
        <PageHero
          arts={["dawn", ...solutions.map((s) => s.art)]}
          slides={[
            { key: "overview", label: "Overview", title: ["Software and AI for", "every stage of a business."], body: "Whether you are launching, growing or running at scale, we start from the problem in front of you and build only what solves it.", cta: { label: "Book a consultation", href: "/contact" } },
            ...solutions.map((s) => ({ key: s.slug, label: s.name, title: s.title, body: s.intro, cta: { label: `Solutions for ${s.name.toLowerCase()}`, href: solutionHref(s.slug) } })),
          ]}
        />

        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <h2 className={`${h2} px-1 pt-4`}>Find the problem you want solved.</h2>
            <ul className="mt-6 grid gap-3 lg:grid-cols-3 2xl:gap-4">
              {solutions.map((s, k) => {
                const Icon = solutionIcons[s.icon];
                return (
                  <li key={s.slug}>
                    <Reveal delay={k * 0.06} className="h-full">
                      <Link href={solutionHref(s.slug)} className="group flex h-full flex-col border border-transparent bg-sage/60 p-7 transition-all duration-300 hover:border-line hover:bg-white hover:shadow-[0_18px_40px_-24px_rgb(6_60_40/0.35)] md:p-9">
                        <span className="flex h-12 w-12 items-center justify-center bg-white text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white"><Icon className="h-5 w-5" strokeWidth={1.7} /></span>
                        <p className="mt-10 text-[24px] leading-snug font-semibold text-ink">{s.name}</p>
                        <p className="mt-2 text-[16px] leading-[1.5] text-ink-soft">{s.short}</p>
                        <p className="mt-8 text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">Problems we solve</p>
                        <ul className="mt-3 mb-8 space-y-2.5">
                          {s.problems.map((p) => (
                            <li key={p.problem} className="flex items-start gap-3 text-[15px] text-ink">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.4} />{p.problem}
                            </li>
                          ))}
                        </ul>
                        <span className="mt-auto flex items-center justify-between border-t border-line pt-4 text-[14px] font-medium text-ink">
                          See how we solve them <ArrowRight className="h-4 w-4 text-ink/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand" />
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="grid gap-6 border border-line bg-surface px-6 py-10 sm:px-10 md:px-14 md:py-12 lg:grid-cols-[2fr_1fr] lg:items-center">
              <div>
                <h2 className={h2}>Not sure which fits?</h2>
                <p className="mt-3 max-w-xl text-[17px] leading-[1.5] text-ink-soft">Tell us what is slowing you down. We will tell you honestly what to build first, and what not to build at all.</p>
              </div>
              <Link href="/contact" className="btn btn-primary group justify-self-start lg:justify-self-end">Book a consultation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
