import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { Logo } from "./logo";
import { nav, site } from "@/lib/content";

const badges = [
  { icon: Building2, top: "Registered in", bottom: "England & Wales" },
  { icon: ShieldCheck, top: "Data protection", bottom: "by design" },
  { icon: MapPin, top: "Headquartered", bottom: "in London" },
];

export function Footer() {
  return (
    <footer className="pt-10 pb-10">
      <div className="container-x">
        <div className="hairline rounded-[2rem] bg-white/75 p-8 shadow-soft md:p-12">
          <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-5">
                <Logo />
                <span className="border-l border-line pl-5 text-sm leading-tight text-ink-soft">A trading name of<br />{site.legalName}</span>
              </div>
              <p className="mt-8 max-w-sm text-ink-soft">{site.tagline}</p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-[15px] sm:grid-cols-3">
              <ul className="space-y-3 font-medium">
                {nav.map((n) => (<li key={n.href}><a href={n.href} className="transition-colors hover:text-brand-700">{n.label}</a></li>))}
              </ul>
              <ul className="space-y-3 font-medium">
                <li><a href="https://trainifyhub.co.uk" target="_blank" rel="noreferrer" className="transition-colors hover:text-brand-700">TrainifyHUB</a></li>
                <li><a href="#products" className="transition-colors hover:text-brand-700">Exam Portal</a></li>
                <li><a href="#approach" className="transition-colors hover:text-brand-700">Research</a></li>
              </ul>
              <ul className="space-y-3 font-medium">
                <li><a href="#services" className="transition-colors hover:text-brand-700">AI Voice Agents</a></li>
                <li><a href="#services" className="transition-colors hover:text-brand-700">WhatsApp Automation</a></li>
                <li><a href="#contact" className="transition-colors hover:text-brand-700">Contact</a></li>
                <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-brand-700">Email us</a></li>
              </ul>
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
