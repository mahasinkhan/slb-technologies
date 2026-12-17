import { ArrowRight } from "lucide-react";
import { capabilities } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  { title: "Discover", body: "A short call and a workshop to map your process, systems and goals. You get a fixed-scope proposal with a clear price." },
  { title: "Design", body: "Flows, screens and the AI behaviour designed with your team, so everyone agrees what good looks like before we build." },
  { title: "Build & verify", body: "Working software every week. Automated tests, security checks and human review on every change before it ships." },
  { title: "Run & improve", body: "Web, mobile and messaging channels monitored around the clock, with issues fixed before your customers notice." },
];

export function Approach() {
  return (
    <section id="approach" className="py-12 md:py-16">
      <div className="container-x">
        <SectionHeading title="From idea to live, and everything after." />

        <ol className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="h-full">
              <Reveal delay={i * 0.07} className="h-full">
                <div className="bar-hover relative flex h-full flex-col bg-white p-[26px] md:p-8">
                  <span className="text-[59px] leading-none font-semibold tracking-[-0.04em] text-brand-soft">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-10 text-ink">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-[26px] text-ink-soft">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-8">
          <div className="grid gap-10 bg-surface p-[26px] md:p-[50px] lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h3 className="t-h2 text-ink">One team, every capability, backed by research.</h3>
              <p className="t-body-lg mt-4 text-ink-soft">Design, engineering, AI, cloud and security from a single partner, with SL Brothers&apos; Research &amp; Innovation division working on ways to make AI dependable before it acts.</p>
              <a href="/contact" className="btn btn-primary mt-8">Book a consultation <ArrowRight className="arrow h-4 w-4" /></a>
            </div>
            <ul className="grid grid-cols-2 gap-px border border-line bg-line">
              {capabilities.map((c) => (
                <li key={c} className="flex items-center gap-3 bg-white px-5 py-4 text-[14px] font-semibold text-ink">
                  <span aria-hidden className="h-2 w-2 shrink-0 bg-brand-soft" />{c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
