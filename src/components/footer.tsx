import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { Logo } from "./logo";
import { nav, site } from "@/lib/content";
import { industriesByGroup, industryHref } from "@/lib/industries";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";

const badges = [
  { icon: Building2, top: "Registered in", bottom: "England & Wales" },
  { icon: ShieldCheck, top: "Data protection", bottom: "by design" },
  { icon: MapPin, top: "Headquartered", bottom: "in London" },
];

// Plain links (no client components), so the footer adds no JavaScript to any page.
// Section links point at the home page ("/#services") so they work from every page.
const home = (href: string) => (href.startsWith("#") ? `/${href}` : href);
const companyLinks = (() => {
  const list = nav.map((n) => ({ label: n.label, href: home(n.href) }));
  const at = list.findIndex((n) => n.href === "/#services");
  list.splice(at >= 0 ? at + 1 : list.length, 0, { label: "Industries", href: "/industries" });
  return list;
})();

const linkClass = "transition-colors hover:text-brand-700";

export function Footer() {
  return (
    <footer className="pt-10 pb-10">
      <div className="container-x">
        <div className="hairline rounded-[2rem] bg-white/75 p-8 shadow-soft md:p-12">
          <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-5">
                <Logo height={46} />
                <span className="border-l border-line pl-5 text-sm leading-tight text-ink-soft">A trading name of<br />{site.legalName}</span>
              </div>
              <p className="mt-8 max-w-sm text-ink-soft">{site.tagline}</p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-[15px] sm:grid-cols-3">
              <ul className="space-y-3 font-medium">
                {companyLinks.map((n) => (
                  <li key={n.href + n.label}>
                    <a href={n.href} className={linkClass}>{n.label}</a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3 font-medium">
                <li><a href="https://trainifyhub.co.uk" target="_blank" rel="noreferrer" className={linkClass}>TrainifyHUB</a></li>
                <li><a href="/#products" className={linkClass}>Exam Portal</a></li>
                <li><a href="/#approach" className={linkClass}>Research</a></li>
              </ul>
              <ul className="space-y-3 font-medium">
                <li><a href="/#services" className={linkClass}>AI Voice Agents</a></li>
                <li><a href="/#services" className={linkClass}>WhatsApp Automation</a></li>
                <li><a href="#contact" className={linkClass}>Contact</a></li>
                <li><a href={`mailto:${contact.email}`} className={linkClass}>Email us</a></li>
                {phoneHref && <li><a href={phoneHref} className={linkClass}>Call us</a></li>}
                {whatsappHref && <li><a href={whatsappHref} target="_blank" rel="noreferrer" className={linkClass}>WhatsApp us</a></li>}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-line pt-10">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-[1.45rem] text-ink">Industries we serve</p>
              <a href="/industries" className="link-underline shrink-0 text-sm text-ink-soft transition-colors hover:text-ink">All industries</a>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
              {industriesByGroup.map((g) => (
                <div key={g.key}>
                  <p className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase md:tracking-[0.18em]">{g.label}</p>
                  <ul className="mt-3 space-y-2.5 text-[14.5px]">
                    {g.items.map((i) => (
                      <li key={i.slug}>
                        <a href={industryHref(i.slug)} className="text-ink-soft transition-colors hover:text-brand-700">{i.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-6">
              {badges.map((b) => (
                <div key={b.bottom} className="flex items-center gap-3">
                  <span className="hairline flex h-12 w-12 items-center justify-center rounded-full bg-white/70 shadow-soft"><b.icon className="h-5 w-5 text-ink/70" strokeWidth={1.5} /></span>
                  <span className="font-display text-[15px] leading-tight text-ink/80">{b.top}<br />{b.bottom}</span>
                </div>
              ))}
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted md:text-right">
              Company no. {site.companyNo} &middot; {site.address}<br />&copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
