import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/sections/contact";
import { Aurora } from "@/components/ui/aurora";
import { Button, Orb } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { IndustryGrid } from "@/components/industry-grid";
import { industries, type ServiceKey } from "@/lib/industries";
import { industryDetails } from "@/lib/industry-details";
import { site } from "@/lib/content";

const description =
  "AI agents, voice agents, WhatsApp automation and lead generation for healthcare, life sciences, hotels, travel, restaurants, food, real estate, construction, manufacturing, logistics, finance, education, retail, legal and automotive.";

export const metadata: Metadata = {
  title: "Industries",
  description,
  alternates: { canonical: "/industries" },
  openGraph: { title: `Industries \u2014 ${site.name}`, description, url: "/industries", siteName: site.name, type: "website", locale: "en_GB" },
};

const d = (s: number) => ({ animationDelay: `${s}s` });

export default function IndustriesPage() {
  const items = industries.map((i) => ({
    ...i,
    services: [...new Set(industryDetails[i.slug].uses.map((u) => u.service))] as ServiceKey[],
  }));

  return (
    <>
      <Navbar />
      <main id="top">
        <section className="relative overflow-hidden pt-[calc(var(--topbar-h)+7rem)] pb-10 md:pt-[calc(var(--topbar-h)+9rem)] md:pb-14">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_88%_0%,#e1f4ec_0%,transparent_70%),radial-gradient(45%_40%_at_0%_12%,#eef7fb_0%,transparent_70%)]" />
          <div className="container-x">
            <nav aria-label="Breadcrumb" className="hero-fade flex items-center gap-1.5 text-[13px] text-muted">
              <Link href="/" className="transition-colors hover:text-ink">Home</Link>
              <ChevronRight className="h-3.5 w-3.5 text-ink/30" />
              <span aria-current="page" className="text-ink-soft">Industries</span>
            </nav>
            <h1 className="font-display mt-9 max-w-5xl text-[clamp(2.8rem,6.6vw,6.4rem)] leading-[0.98] tracking-[-0.035em] text-ink">
              <span className="block overflow-hidden pb-[0.1em]"><span className="hero-rise block" style={d(0.05)}>AI shaped around</span></span>
              <span className="block overflow-hidden pb-[0.1em]"><span className="hero-rise text-soft-gradient block pr-[0.06em] italic" style={d(0.15)}>your industry.</span></span>
            </h1>
            <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
              <p className="hero-fade-up max-w-2xl text-[17px] leading-relaxed text-ink-soft md:text-[19px]" style={d(0.3)}>
                From hospitals to hotels and building sites to banks: we shape the same proven building blocks, AI agents, voice agents, WhatsApp automation and lead generation, around the systems, rules and customers of each sector.
              </p>
              <div className="hero-fade-up flex md:justify-end" style={d(0.4)}>
                <Button href="#contact" arrow className="pr-3">Book a discovery call</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12">
          <div className="container-x">
            <IndustryGrid items={items} />
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container-x">
            <Reveal>
              <Aurora tone="ocean" className="hairline rounded-[2rem] px-6 py-16 text-center md:py-24">
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.55),transparent_65%)]" />
                <div className="relative">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">Any sector</p>
                  <h2 className="font-display mt-5 text-4xl leading-tight text-ink md:text-6xl">Don&apos;t see <span className="italic">your industry?</span></h2>
                  <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">The same building blocks work anywhere people call, message, fill in forms or chase paperwork. Tell us how your team works and we will show you where AI fits.</p>
                  <div className="mt-10 flex justify-center">
                    <Button href="#contact" variant="pearl" arrow className="h-14 pr-4 pl-4 text-base"><Orb /> Book my discovery call</Button>
                  </div>
                </div>
              </Aurora>
            </Reveal>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
