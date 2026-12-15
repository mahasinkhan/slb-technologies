"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "./logo";
import { TopBar } from "./top-bar";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { Aurora } from "./ui/aurora";
import { industries } from "@/lib/industries";
import { cn } from "@/lib/utils";

type CardMenu = "services" | "solutions" | "products";
type MenuKey = CardMenu | "industries";

const ease = [0.22, 1, 0.36, 1] as const;
const industryCount = industries.length;

// The Industries menu is fetched the first time a desktop visitor points at the header,
// so phones never download it.
const loadPanel = () => import("./industries-panel");
const IndustriesPanel = dynamic(() => loadPanel().then((m) => m.IndustriesPanel), {
  ssr: false,
  loading: () => <div className="h-[340px]" />,
});

// Section links start with "/" so they also work from the industry pages.
const menus: Record<CardMenu, { items: { title: string; body: string; href: string; tone: "mint" | "ocean" | "forest" }[] }> = {
  services: {
    items: [
      { title: "AI Agents", body: "Digital workers across your tools.", href: "/#services", tone: "ocean" },
      { title: "AI Voice Agents", body: "Answer and make calls 24/7.", href: "/#services", tone: "mint" },
      { title: "WhatsApp Automation", body: "Bookings, orders and support.", href: "/#services", tone: "forest" },
      { title: "AI Lead Generation", body: "Find and qualify prospects.", href: "/#services", tone: "ocean" },
    ],
  },
  solutions: {
    items: [
      { title: "Founders & Startups", body: "From idea to launch in weeks.", href: "/#solutions", tone: "ocean" },
      { title: "Enterprises", body: "Add AI to the systems you run, safely.", href: "/#solutions", tone: "mint" },
      { title: "Education Providers", body: "Learning and assessment that scales.", href: "/#solutions", tone: "forest" },
    ],
  },
  products: {
    items: [
      { title: "TrainifyHUB", body: "Learning management for UK providers.", href: "https://trainifyhub.co.uk", tone: "mint" },
      { title: "Exam Portal", body: "Online exams, results and analytics.", href: "/#products", tone: "ocean" },
      { title: "Our approach", body: "How we make AI dependable.", href: "/#approach", tone: "forest" },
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
  { label: "Services", href: "/#services" },
  { label: "Industries", href: "/industries" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Products", href: "/#products" },
  ...links,
  { label: "Contact", href: "#contact" },
];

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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  // While the phone menu is open, the page behind it does not scroll
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [mobile]);

  // Close any open menu after navigating to another page
  useEffect(() => { setMenu(null); setMobile(false); }, [pathname]);

  const openMenu = (k: MenuKey) => { if (timer.current) clearTimeout(timer.current); setMenu(k); };
  const closeSoon = () => { timer.current = setTimeout(() => setMenu(null), 140); };
  const solid = scrolled || menu !== null || mobile;

  return (
    <>
      <AnimatePresence>
        {menu && (
          <motion.div key="veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={() => setMenu(null)} className="fixed inset-0 z-40 bg-ink/15 backdrop-blur-md" />
        )}
        {mobile && (
          <motion.div key="mobile-veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={() => setMobile(false)} className="fixed inset-0 z-40 bg-ink/25 lg:hidden" />
        )}
      </AnimatePresence>

      <header className={cn("fixed inset-x-0 top-0 z-50 transition-[translate,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", scrolled && "-translate-y-(--topbar-h)", solid ? "bg-white md:bg-white/80 md:backdrop-blur-xl" : "bg-transparent", scrolled && !menu && "border-b border-line/70")} onMouseLeave={closeSoon}>
        <TopBar hidden={scrolled} />
        <div className="container-x flex h-[72px] items-center justify-between">
          <div className="flex min-w-0 items-center gap-6 xl:gap-10">
            <Link href="/" aria-label="SLB Technologies home"><Logo /></Link>
            <nav className="hidden items-center lg:flex" aria-label="Primary" onPointerEnter={loadPanel} onFocus={loadPanel}>
              {order.map(({ key: k, label }) => (
                <button
                  key={k}
                  type="button"
                  onMouseEnter={() => openMenu(k)}
                  onClick={() => setMenu(menu === k ? null : k)}
                  aria-expanded={menu === k}
                  className={cn("flex items-center gap-1 px-2 py-2 text-[14.5px] whitespace-nowrap transition-colors xl:px-3.5", menu === k || (k === "industries" && inIndustries) ? "text-ink" : "text-ink-soft hover:text-ink")}
                >
                  {label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", menu === k && "rotate-180")} />
                </button>
              ))}
              {links.map((l) => (
                <a key={l.href} href={l.href} onMouseEnter={closeSoon} className="px-2 py-2 text-[14.5px] whitespace-nowrap text-ink-soft transition-colors hover:text-ink xl:px-3.5">{l.label}</a>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <a href="#contact" className="hidden px-4 text-[14.5px] whitespace-nowrap text-ink-soft transition-colors hover:text-ink md:block lg:hidden xl:block">Contact</a>
            <a href="#contact" className="btn-mint hidden h-11 items-center rounded-full px-5 text-[14.5px] font-medium whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex"><span className="lg:hidden xl:inline">Book a discovery call</span><span className="hidden lg:inline xl:hidden">Book a call</span></a>
            <button type="button" onClick={() => setMobile((v) => !v)} className="btn-pearl inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}>
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {menu && (
            <motion.div key={menu} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} onMouseEnter={() => openMenu(menu)} className="hidden bg-white lg:block">
              {menu === "industries" ? (
                <IndustriesPanel onPick={() => setMenu(null)} />
              ) : (
                <div className={cn("container-x grid gap-5 pt-2 pb-8", menus[menu].items.length === 4 ? "grid-cols-4" : "grid-cols-3")}>
                  {menus[menu].items.map((it, i) => (
                    <motion.a key={it.title} href={it.href} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} onClick={() => setMenu(null)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05, ease }} className="group block">
                      <Aurora tone={it.tone} className="hairline h-36 rounded-2xl">
                        <div className="glass absolute inset-x-[18%] top-[22%] bottom-[-12%] rounded-xl transition-transform duration-500 group-hover:-translate-y-2" />
                      </Aurora>
                      <div className="mt-3 flex items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-[1.2rem] text-ink">{it.title}</p>
                          <p className="mt-0.5 text-[13.5px] text-muted">{it.body}</p>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                      </div>
                    </motion.a>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobile && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden rounded-b-[1.75rem] border-t border-line bg-white shadow-lift lg:hidden" aria-label="Mobile">
              <div className="container-x max-h-[calc(100svh-var(--topbar-h)-72px)] overflow-y-auto overscroll-contain py-2">
                {mobileLinks.map((item) =>
                  item.href.includes("#") ? (
                    <a key={item.label} href={item.href} onClick={() => setMobile(false)} className="block border-b border-line/70 py-4 text-[17px] text-ink last:border-0">{item.label}</a>
                  ) : (
                    <Link key={item.label} href={item.href} onClick={() => setMobile(false)} className="flex items-center justify-between border-b border-line/70 py-4 text-[17px] text-ink">
                      {item.label}
                      <span className="rounded-full bg-sage px-2.5 py-0.5 text-[12px] text-brand-800">{industryCount} sectors</span>
                    </Link>
                  ),
                )}
                <div className="flex gap-2 pt-4 pb-5">
                  {phoneHref && (
                    <a href={phoneHref} className="btn-pearl flex flex-1 flex-col items-center gap-1.5 rounded-2xl py-3 text-[13px] text-ink">
                      <Phone className="h-4 w-4 text-brand-700" strokeWidth={1.8} />Call
                    </a>
                  )}
                  {whatsappHref && (
                    <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-pearl flex flex-1 flex-col items-center gap-1.5 rounded-2xl py-3 text-[13px] text-ink">
                      <MessageCircle className="h-4 w-4 text-brand-700" strokeWidth={1.8} />WhatsApp
                    </a>
                  )}
                  <a href={`mailto:${contact.email}`} className="btn-pearl flex flex-1 flex-col items-center gap-1.5 rounded-2xl py-3 text-[13px] text-ink">
                    <Mail className="h-4 w-4 text-brand-700" strokeWidth={1.8} />Email
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
