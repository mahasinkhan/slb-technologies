"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { industries } from "@/lib/industries";
import { serviceHref, servicesByGroup } from "@/lib/services";
import { servicePageIcons } from "./industry-icon";
import { cn } from "@/lib/utils";

type CardMenu = "solutions" | "products";
type MenuKey = CardMenu | "services" | "industries";

const ease = [0.22, 1, 0.36, 1] as const;

// Parent company website, linked from the header
const SLB_PARENT = "https://slbrothers.co.uk";

const loadPanel = () => import("./industries-panel");
const IndustriesPanel = dynamic(() => loadPanel().then((m) => m.IndustriesPanel), { ssr: false, loading: () => <div className="h-[320px]" /> });

const menus: Record<CardMenu, { intro: { title: string; body: string }; items: { title: string; body: string; href: string }[] }> = {
  solutions: {
    intro: { title: "Who we work with", body: "Software and AI for every stage of a business." },
    items: [
      { title: "Startups", body: "Launch your web or mobile product.", href: "/solutions/startups" },
      { title: "Growing businesses", body: "Automate and scale operations.", href: "/solutions/growing-businesses" },
      { title: "Enterprises", body: "Add AI to the systems you run, safely.", href: "/solutions/enterprises" },
    ],
  },
  products: {
    intro: { title: "Our products", body: "Platforms we build, run and grow ourselves." },
    items: [
      { title: "TrainifyHUB", body: "Learning management for training providers.", href: "https://trainifyhub.co.uk" },
      { title: "Assessora", body: "Secure, fully invigilated online exams.", href: "https://assessora.slbrothers.co.uk" },
      { title: "SnapSearch", body: "U-CAP engine for accredited training search.", href: "https://snapsearch.uk" },
    ],
  },
};

const order: { key: MenuKey; label: string }[] = [
  { key: "services", label: "Services" },
  { key: "industries", label: "Industries" },
  { key: "solutions", label: "Solutions" },
  { key: "products", label: "Products" },
];

const links = [
  { label: "How we work", href: "/#approach" },
  { label: "FAQ", href: "/#faq" },
];

const mobileLinks = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/#products" },
  ...links,
  { label: "Contact", href: "/contact" },
];

// Services mega menu: three groups, every service links to its own page
function ServicesPanel({ onPick }: { onPick: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-10">
        {servicesByGroup.map((g, gi) => (
          <motion.div key={g.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: gi * 0.05, ease }}>
            <p className="t-label border-b-2 border-ink pb-3 text-ink">{g.label}</p>
            <ul>
              {g.items.map((s) => {
                const I = servicePageIcons[s.icon];
                return (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} onClick={onPick} className="group flex items-start gap-3 border-b border-line py-3.5 transition-colors hover:text-brand">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-surface text-brand transition-colors group-hover:bg-brand-deep group-hover:text-white"><I className="h-4 w-4" strokeWidth={1.8} /></span>
                      <span className="min-w-0">
                        <span className="block text-[14.5px] leading-snug font-semibold">{s.name}</span>
                        <span className="t-body-sm block text-ink-soft">{s.short}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between gap-6 bg-surface px-6 py-4">
        <p className="t-body-sm text-ink-soft"><span className="font-semibold text-ink">Not sure where to start?</span> One discovery call covers every service.</p>
        <Link href="/services" onClick={onPick} className="t-label group inline-flex items-center gap-2 text-brand">
          All services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const inIndustries = pathname?.startsWith("/industries") ?? false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMenu(null), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [mobile]);

  useEffect(() => { setMenu(null); setMobile(false); }, [pathname]);

  const openMenu = (k: MenuKey) => { if (timer.current) clearTimeout(timer.current); setMenu(k); };
  const closeSoon = () => { timer.current = setTimeout(() => setMenu(null), 140); };
  const navItem = "relative flex h-(--nav-h) items-center gap-1.5 px-2.5 text-[15px] font-medium transition-colors xl:px-3.5";

  return (
    <>
      {/* Spacer: pages start below the floating header; the first section of a page can pull up under it with .under-header */}
      <div aria-hidden className="h-(--header-space)" />

      <AnimatePresence>
        {menu && <motion.div key="veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={() => setMenu(null)} className="fixed inset-0 z-40 hidden bg-night/40 lg:block" />}
      </AnimatePresence>

      {/* Floating header: detached from the page edges, square corners, lifts with a shadow once scrolled */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-(--header-gap)" onMouseLeave={closeSoon}>
        <div className="container-x">
          <div className={cn("pointer-events-auto relative border border-line bg-white transition-shadow duration-300", scrolled || menu || mobile ? "shadow-[0_18px_40px_-18px_rgb(6_60_40/0.45)]" : "shadow-[0_10px_30px_-20px_rgb(6_60_40/0.35)]")}>
            <div className="flex h-(--nav-h) items-center justify-between gap-4 pr-2 pl-5 lg:pl-6">
              <div className="flex min-w-0 items-center gap-5 xl:gap-8">
                <Link href="/" aria-label="SLB Technologies home" className="shrink-0"><Logo height={34} className="h-8 w-auto lg:h-[34px]" /></Link>
                <nav className="hidden items-center lg:flex" aria-label="Primary" onPointerEnter={loadPanel} onFocus={loadPanel}>
                  {order.map(({ key: k, label }) => {
                    const active = menu === k || (k === "industries" && inIndustries);
                    return (
                      <button
                        key={k}
                        type="button"
                        onPointerEnter={(e) => e.pointerType === "mouse" && openMenu(k)}
                        onClick={() => setMenu(menu === k ? null : k)}
                        aria-expanded={menu === k}
                        className={cn(navItem, active ? "text-brand" : "text-ink hover:text-brand")}
                      >
                        {label}
                        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", menu === k && "rotate-180")} strokeWidth={2.4} />
                        <span aria-hidden className={cn("absolute inset-x-2.5 bottom-0 h-[3px] origin-left bg-brand transition-transform duration-300 xl:inset-x-3.5", menu === k ? "scale-x-100" : "scale-x-0")} />
                      </button>
                    );
                  })}
                  {links.map((l) => (
                    <a key={l.href} href={l.href} onPointerEnter={(e) => e.pointerType === "mouse" && closeSoon()} className={cn(navItem, "text-ink hover:text-brand")}>{l.label}</a>
                  ))}
                </nav>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a href={SLB_PARENT} target="_blank" rel="noreferrer" className="group hidden h-[50px] items-center gap-2 border-r border-line px-4 text-[15px] font-medium text-ink-soft transition-colors hover:text-brand xl:inline-flex">
                  <span className="leading-none">SL Brothers</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.4} />
                </a>
                <a href="/contact" className="btn btn-primary hidden sm:inline-flex">Book a consultation <ArrowRight className="arrow h-4 w-4" strokeWidth={2.2} /></a>
                <button type="button" onClick={() => setMobile((v) => !v)} className="flex h-[51px] w-[51px] items-center justify-center border border-line text-ink lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}>
                  {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Desktop mega menus: a flat panel under the floating bar, the same width */}
            <AnimatePresence mode="wait">
              {menu && (
                <motion.div key={menu} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease }} onMouseEnter={() => openMenu(menu)} className="absolute -inset-x-px top-full hidden pt-2 lg:block">
                  <div className="border border-line border-t-[3px] border-t-brand bg-white px-8 py-8 shadow-[0_30px_60px_-30px_rgb(6_60_40/0.45)]">
                    {menu === "industries" ? (
                      <IndustriesPanel onPick={() => setMenu(null)} />
                    ) : menu === "services" ? (
                      <ServicesPanel onPick={() => setMenu(null)} />
                    ) : (
                      <div className="grid grid-cols-[1fr_3fr] gap-10">
                        <div className="border-r border-line pr-8">
                          <p className="t-h3 text-ink">{menus[menu].intro.title}</p>
                          <p className="t-body-sm mt-3 text-ink-soft">{menus[menu].intro.body}</p>
                        </div>
                        <div className={cn("grid gap-px bg-line", menus[menu].items.length === 4 ? "grid-cols-4" : "grid-cols-3")}>
                          {menus[menu].items.map((it, i) => (
                            <motion.a key={it.title} href={it.href} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} onClick={() => setMenu(null)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.04, ease }} className="bar-hover group flex min-h-[160px] flex-col bg-white p-6 transition-colors hover:bg-surface">
                              <span className="t-label-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                              <span className="mt-4 text-[17px] leading-snug font-semibold text-ink">{it.title}</span>
                              <span className="t-body-sm mt-1.5 text-ink-soft">{it.body}</span>
                              <ArrowUpRight className="mt-auto h-4 w-4 self-end text-ink/30 transition-colors group-hover:text-brand" />
                            </motion.a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Phone and tablet menu: a panel under the floating bar */}
          <AnimatePresence>
            {mobile && (
              <motion.nav initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="pointer-events-auto mt-2 max-h-[calc(100svh-var(--header-space)-16px)] overflow-y-auto overscroll-contain border border-line bg-white px-5 py-2 shadow-[0_30px_60px_-30px_rgb(6_60_40/0.45)] lg:hidden" aria-label="Mobile">
                {mobileLinks.map((item, i) => (
                  <motion.a key={item.label} href={item.href} onClick={() => setMobile(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: i * 0.04, ease }} className="flex items-center justify-between border-b border-line py-4 text-[18px] font-semibold tracking-[-0.01em] text-ink">
                    {item.label}
                    {item.href === "/industries" ? <span className="chip">{industries.length} sectors</span> : <ArrowRight className="h-5 w-5 text-brand" />}
                  </motion.a>
                ))}
                <a href={SLB_PARENT} target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-line py-4 text-[18px] font-semibold tracking-[-0.01em] text-ink">
                  SL Brothers Ltd <ArrowUpRight className="h-5 w-5 text-brand" />
                </a>
                <div className="grid gap-3 py-5">
                  <a href="/contact" onClick={() => setMobile(false)} className="btn btn-primary w-full">Book a consultation</a>
                  <div className="grid grid-cols-2 gap-3">
                    {phoneHref && <a href={phoneHref} className="btn btn-outline">Call</a>}
                    {whatsappHref ? <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-outline">WhatsApp</a> : <a href={`mailto:${contact.email}`} className="btn btn-outline">Email</a>}
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
