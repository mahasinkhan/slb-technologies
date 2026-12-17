import Link from "next/link";
import { ArrowUpRight, CornerDownRight, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { industries, industryHref } from "@/lib/industries";
import { serviceHref, services } from "@/lib/services";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { SectorTicker } from "./footer/sector-ticker";
import { WorldMap } from "./footer/world-map";
import { DotWordmark } from "./footer/dot-wordmark";

// Footer in an editorial layout: tagline, quick contact buttons and links, an industries / services
// ticker, office details beside a dotted world map, a small legal row and a giant dotted wordmark.

const label = "font-mono text-[11px] leading-4 tracking-[0.04em] text-muted uppercase";

const company = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/#products" },
  { label: "How we work", href: "/#approach" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact us", href: "/contact" },
  { label: "SL Brothers", href: "https://slbrothers.co.uk", external: true },
];

const products = [
  { label: "TrainifyHUB", href: "https://trainifyhub.co.uk" },
  { label: "Assessora", href: "https://assessora.slbrothers.co.uk" },
  { label: "SnapSearch", href: "https://snapsearch.uk" },
];

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

const round = "flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="text-ink">
      <div className="container-x pt-14 md:pt-20">
        {/* Tagline */}
        <div className="grid gap-y-6 lg:grid-cols-[1fr_3fr] lg:gap-x-16">
          <p className="border-b border-line pb-6 text-[14px] leading-[1.45] text-ink">
            One team for AI and software.
            <br />
            Every step of the build.
          </p>
          <div className="hidden border-b border-line lg:block" />
        </div>

        {/* Contact buttons, company links, products */}
        <div className="grid gap-y-12 pt-10 lg:grid-cols-[1fr_3fr] lg:gap-x-16 md:pt-14">
          <div>
            <p className={label}>Talk to us</p>
            <div className="mt-4 flex gap-2.5">
              <a href={`mailto:${contact.email}`} aria-label="Email us" className={round}><Mail className="h-4 w-4" /></a>
              {phoneHref && <a href={phoneHref} aria-label="Call us" className={round}><Phone className="h-4 w-4" /></a>}
              {whatsappHref && <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className={round}><MessageCircle className="h-4 w-4" /></a>}
            </div>
          </div>
          <div className="grid gap-y-10 md:grid-cols-[2fr_1fr] md:gap-x-16">
            <div>
              <p className={label}>Company</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
                {company.map((c) => (
                  <li key={c.label}>
                    {c.external ? (
                      <a href={c.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[16px] font-medium text-ink transition-colors hover:text-brand">{c.label}<ArrowUpRight className="h-3.5 w-3.5" /></a>
                    ) : (
                      <Link href={c.href} className="text-[16px] font-medium text-ink transition-colors hover:text-brand">{c.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={label}>Our products</p>
              <p className="mt-4 text-[14px] leading-[1.5] text-ink-soft">Platforms we build, run and grow ourselves.</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {products.map((p) => (
                  <li key={p.label}>
                    <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-[11px] tracking-[0.04em] text-ink uppercase transition-colors hover:border-brand hover:text-brand">
                      {p.label}<ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Industries / services ticker */}
        <div className="grid pt-14 lg:grid-cols-[1fr_3fr] lg:gap-x-16 md:pt-20">
          <div className="min-w-0 border-b border-line pb-8 lg:col-start-2">
            <SectorTicker
              industries={industries.map((i) => ({ label: i.name, href: industryHref(i.slug) }))}
              services={services.map((s) => ({ label: s.name, href: serviceHref(s.slug) }))}
            />
          </div>
        </div>

        {/* Office photo, details and the map */}
        <div className="grid gap-y-10 pt-10 lg:grid-cols-[1fr_3fr] lg:gap-x-16 md:pt-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/videos/it-3.webp" alt="Engineers at work" width={1280} height={720} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover grayscale" />
          <div className="grid gap-y-10 md:grid-cols-[1fr_1fr_1.3fr] md:gap-x-12">
            <div className="space-y-8">
              <div>
                <p className={label}>Head office</p>
                <p className="mt-2 text-[16px] leading-[1.35] font-medium">{site.address.replace(", London", ",\u00a0London")}</p>
                <a href={mapsHref} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-[14px] text-ink underline underline-offset-4 hover:text-brand">
                  <CornerDownRight className="h-4 w-4" /> Directions on Google
                </a>
              </div>
              <div>
                <p className={label}>Serving clients</p>
                <p className="mt-2 text-[16px] font-medium">Worldwide, from London</p>
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <p className={label}>Email</p>
                <a href={`mailto:${contact.email}`} className="mt-2 block text-[16px] font-medium break-all hover:text-brand">{contact.email}</a>
              </div>
              {phoneHref && (
                <div>
                  <p className={label}>Phone</p>
                  <a href={phoneHref} className="mt-2 block text-[16px] font-medium hover:text-brand">{contact.phone}</a>
                </div>
              )}
              {whatsappHref && (
                <div>
                  <p className={label}>WhatsApp</p>
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="mt-2 block text-[16px] font-medium hover:text-brand">Chat with us</a>
                </div>
              )}
            </div>
            <WorldMap className="w-full self-center" />
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-14 grid gap-4 border-t border-line pt-6 font-mono text-[10.5px] leading-4 tracking-[0.04em] text-ink-soft uppercase md:mt-20 lg:grid-cols-[1fr_3fr] lg:gap-x-16">
          <p>
            &copy; {year} {site.legalName}. SLB Technologies is a trading name of{" "}
            <a href="https://slbrothers.co.uk" target="_blank" rel="noreferrer" className="font-semibold text-ink underline underline-offset-2">{site.legalName}</a>
          </p>
          <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/services" className="hover:text-ink">Services</Link>
              <Link href="/industries" className="hover:text-ink">Industries</Link>
              <Link href="/solutions" className="hover:text-ink">Solutions</Link>
              <Link href="/contact" className="hover:text-ink">Contact</Link>
              <a href="/sitemap.xml" className="hover:text-ink">Sitemap</a>
            </nav>
            <p>Registered in England &amp; Wales &middot; Company no. {site.companyNo}</p>
          </div>
        </div>
      </div>

      {/* Giant dotted wordmark */}
      <div className="container-x pt-8 pb-6">
        <DotWordmark text="SLB TECHNOLOGIES" />
      </div>
    </footer>
  );
}
