import { Logo } from "./logo";
import { nav, site } from "@/lib/content";
import { industriesByGroup, industryHref } from "@/lib/industries";
import { serviceHref, services } from "@/lib/services";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";

const home = (href: string) => (href.startsWith("#") ? `/${href}` : href);
const companyLinks = (() => {
  const list = nav.map((n) => ({ label: n.label, href: home(n.href) }));
  const at = list.findIndex((n) => n.href === "/#services");
  list.splice(at >= 0 ? at + 1 : list.length, 0, { label: "Industries", href: "/industries" });
  return list;
})();

const head = "t-label border-b border-white/15 pb-3 text-white";
const link = "text-[14px] leading-[22px] text-white/65 transition-colors hover:text-white";

// Dark charcoal footer: plain links only, so it adds no JavaScript.
export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="h-[3px] bg-brand" />
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr]">
          <div>
            <Logo height={44} tone="light" />
            <p className="mt-8 max-w-sm text-[18px] leading-[30px] text-white/80">{site.tagline}</p>
            <p className="t-label-sm mt-4 text-white/50">London HQ &middot; Serving clients worldwide</p>
            <a href="/contact" className="btn btn-primary mt-8">Start a project</a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <div>
              <p className={head}>Company</p>
              <ul className="mt-5 space-y-3">{companyLinks.map((n) => <li key={n.href + n.label}><a href={n.href} className={link}>{n.label}</a></li>)}</ul>
            </div>
            <div>
              <p className={head}>Services</p>
              <ul className="mt-5 space-y-3">{services.map((s) => <li key={s.slug}><a href={serviceHref(s.slug)} className={link}>{s.name}</a></li>)}</ul>
            </div>
            <div>
              <p className={head}>Products</p>
              <ul className="mt-5 space-y-3">
                <li><a href="https://trainifyhub.co.uk" target="_blank" rel="noreferrer" className={link}>TrainifyHUB</a></li>
                <li><a href="https://assessora.slbrothers.co.uk" target="_blank" rel="noreferrer" className={link}>Assessora</a></li>
                <li><a href="https://snapsearch.uk" target="_blank" rel="noreferrer" className={link}>SnapSearch</a></li>
                <li><a href="/#approach" className={link}>Research</a></li>
              </ul>
            </div>
            <div>
              <p className={head}>Contact</p>
              <ul className="mt-5 space-y-3">
                <li><a href={`mailto:${contact.email}`} className={link}>{contact.email}</a></li>
                {phoneHref && <li><a href={phoneHref} className={link}>{contact.phone}</a></li>}
                {whatsappHref && <li><a href={whatsappHref} target="_blank" rel="noreferrer" className={link}>WhatsApp us</a></li>}
                <li><span className="text-[14px] leading-[22px] text-white/65">{site.address}</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <p className="t-h3 text-white">Industries we serve</p>
            <a href="/industries" className="t-label shrink-0 text-sky transition-colors hover:text-white">All industries</a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {industriesByGroup.map((g) => (
              <div key={g.key}>
                <p className="t-label-sm text-white/45">{g.label}</p>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((i) => <li key={i.slug}><a href={industryHref(i.slug)} className={link}>{i.name}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 text-[13px] leading-[20px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.legalName}. All rights reserved. SLB Technologies is a trading name of <a href="https://slbrothers.co.uk" target="_blank" rel="noreferrer" className="text-white/70 underline-offset-4 hover:text-white hover:underline">{site.legalName}</a>.</p>
          <p>Registered in England &amp; Wales &middot; Company no. {site.companyNo}</p>
        </div>
      </div>
    </footer>
  );
}
