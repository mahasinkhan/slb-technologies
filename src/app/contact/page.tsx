import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/content";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { solutions } from "@/lib/solutions";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";

const description = "Book a free consultation with SLB Technologies about AI agents, automation, web and mobile apps, CRM or SEO.";

export const metadata: Metadata = {
  title: "Book a consultation",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Book a consultation \u2014 ${site.name}`, description, url: "/contact", siteName: site.name, type: "website", locale: "en_GB" },
};

const steps = [
  { title: "Tell us about the project", body: "A few lines on what you want to build or improve is enough." },
  { title: "We reply within one working day", body: "With a time for a free 30-minute call that suits you." },
  { title: "Get a clear proposal", body: "Scope, timeline and a fixed price, so there are no surprises." },
];

type Props = { searchParams: Promise<{ service?: string; industry?: string; solution?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service, industry, solution } = await searchParams;
  // Links from service and industry pages pre-select the topic
  const preService = services.find((s) => s.slug === service)?.name ?? "";
  const preIndustry = industries.find((i) => i.slug === industry)?.name ?? solutions.find((x) => x.slug === solution)?.name ?? "";

  const rows = [
    { icon: Mail, label: "Email", text: site.email, href: `mailto:${site.email}` },
    ...(phoneHref ? [{ icon: Phone, label: "Phone", text: contact.phone, href: phoneHref }] : []),
    ...(whatsappHref ? [{ icon: MessageCircle, label: "WhatsApp", text: "Chat with us", href: whatsappHref }] : []),
    { icon: MapPin, label: "Office", text: site.address, href: "" },
  ];

  return (
    <>
      <Navbar />
      <main id="top">
        <section className="relative -mt-(--header-space) overflow-hidden bg-surface pt-[calc(var(--header-space)+3rem)] pb-28 text-ink md:pt-[calc(var(--header-space)+4.5rem)] md:pb-36">
          <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(6_60_40/0.09)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_right,transparent,#000_75%)]" />
          <div className="container-x relative">
            <h1 className="t-display max-w-3xl">
              <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block">Book a</span></span>
              <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block text-brand" style={{ animationDelay: "0.1s" }}>consultation.</span></span>
            </h1>
            <p className="a-fade-up t-body-lg mt-6 max-w-xl text-ink-soft" style={{ animationDelay: "0.25s" }}>A free 30-minute call with an engineer about what you want to build. No obligation, and a clear plan at the end.</p>
          </div>
        </section>

        {/* The form card overlaps the hero; details sit beside it */}
        <section className="relative pb-12 md:pb-16">
          <div className="container-x -mt-20 grid gap-8 md:-mt-24 lg:grid-cols-[1.5fr_1fr]">
            <div className="a-fade-up self-start border border-line bg-white p-[26px] shadow-[0_30px_60px_-30px_rgb(6_60_40/0.35)] md:p-10" style={{ animationDelay: "0.35s" }}>
              <ContactForm services={services.map((s) => ({ slug: s.slug, name: s.name }))} service={preService} industry={preIndustry} />
            </div>

            <aside className="a-fade-up grid content-start gap-8 lg:pt-28" style={{ animationDelay: "0.45s" }}>
              <div>
                <h2 className="t-h3 text-ink">What happens next</h2>
                <ol className="mt-5 border-t border-line">
                  {steps.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[36px_1fr] gap-3 border-b border-line py-4">
                      <span className="flex h-7 w-7 items-center justify-center bg-brand text-[12px] font-semibold text-white">{i + 1}</span>
                      <span>
                        <span className="block text-[15.5px] font-medium text-ink">{s.title}</span>
                        <span className="t-body-sm mt-0.5 block text-ink-soft">{s.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h2 className="t-h3 text-ink">Prefer to talk directly?</h2>
                <ul className="mt-5 border-t border-line">
                  {rows.map((r) => {
                    const inner = (
                      <>
                        <r.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} />
                        <span>
                          <span className="t-label-sm block text-ink-soft">{r.label}</span>
                          <span className="mt-0.5 block text-[15px] text-ink">{r.text}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={r.label} className="border-b border-line">
                        {r.href ? (
                          <a href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="flex items-start gap-4 py-4 transition-colors hover:text-brand">{inner}</a>
                        ) : (
                          <span className="flex items-start gap-4 py-4">{inner}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
