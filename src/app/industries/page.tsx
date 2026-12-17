import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Showreel } from "@/components/sections/showreel";
import { PageHero } from "@/components/page-hero";
import { Footer } from "@/components/footer";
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


export default function IndustriesPage() {
  const items = industries.map((i) => ({
    ...i,
    services: [...new Set(industryDetails[i.slug].uses.map((u) => u.service))] as ServiceKey[],
  }));

  return (
    <>
      <Navbar />
      <main id="top">
        <PageHero
          arts={["night", "streaks", "aurora", "tide", "dawn"]}
          slides={[
            { key: "overview", label: "Overview", title: ["AI shaped around", "your industry."], body: "From hospitals to hotels and building sites to banks, we shape the same proven building blocks around the systems, rules and customers of each sector.", cta: { label: "Book a consultation", href: "/contact" } },
            { key: "health", label: "Health & science", title: ["Calmer front desks,", "happier patients."], body: "Patient lines, bookings, research and quality workflows, with clinical questions always reaching your people.", cta: { label: "Explore healthcare", href: "/industries/healthcare" } },
            { key: "hospitality", label: "Hospitality & travel", title: ["Every guest answered,", "day and night."], body: "Reservations, requests, orders and reviews for hotels, travel companies, restaurants and food brands.", cta: { label: "Explore hotels", href: "/industries/hotels" } },
            { key: "property", label: "Property & industry", title: ["Sites, properties and", "supply chains, connected."], body: "Lead replies, viewings, tenders, quotes and delivery updates handled automatically and logged for your team.", cta: { label: "Explore construction", href: "/industries/construction" } },
            { key: "services", label: "Services & commerce", title: ["Client work, faster", "and fully accountable."], body: "Onboarding, intake, admissions and customer service for finance, legal, education, retail and automotive.", cta: { label: "Explore financial services", href: "/industries/financial-services" } },
          ]}
        />

        <Showreel
          wide
          className="mb-10 md:mb-14"
          title={<>One team, <span className="text-brand">every industry.</span></>}
          body="The same team designs, builds and runs AI agents and software for hospitals, hotels, building sites, banks and more."
        />

        <section className="pb-10 md:pb-14">
          <div className="container-wide">
            <div className="flex flex-wrap items-end justify-between gap-4 px-1 pb-6">
              <h2 className="text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.2] font-bold tracking-[-0.01em] text-[#121614]">Find your industry.</h2>
            </div>
            <IndustryGrid items={items} />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
