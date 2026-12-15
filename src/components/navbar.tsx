"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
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
  const [hover, setHover] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viaHover = useRef(false);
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
  // A mouse opens menus on hover; touch and keyboard open them on tap or Enter. Clicking a menu
  // that a hover opened keeps it open (a second click closes it), so it never flickers shut.
  const onEnter = (e: ReactPointerEvent, k: MenuKey) => {
    if (e.pointerType !== "mouse") return;
    setHover(k);
    if (menu !== k) viaHover.current = true;
    openMenu(k);
  };
  const onToggle = (k: MenuKey) => {
    const keep = menu === k && viaHover.current;
    viaHover.current = false;
    if (!keep) setMenu(menu === k ? null : k);
  };
  const raised = scrolled || menu !== null || mobile;
  // A soft pill glides under the hovered item (or the item whose menu is open)
  const pill = hover ?? menu;
  const pillEl = <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 520, damping: 42 }} className="absolute inset-0 -z-10 rounded-full bg-ink/[0.055]" />;
  const navItem = "relative isolate flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] whitespace-nowrap transition-colors duration-300 xl:px-3.5";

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

      <header className={cn("pointer-events-none fixed inset-x-0 top-0 z-50 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", scrolled && "-translate-y-(--topbar-h)")} onMouseLeave={closeSoon}>
        <div className="pointer-events-auto"><TopBar hidden={scrolled} /></div>

        {/* Floating capsule. At the top of the page it floats inside the hero frame; once scrolled it
            settles 10px from the top of the screen and narrows on wide screens. Only the capsule and its
            menus take clicks, so the page stays usable around them. */}
        <div className={cn("container-x transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", scrolled ? "pt-2.5" : "pt-[calc(var(--inset)+10px)] md:pt-[calc(var(--inset)+16px)]")}>
          <div className={cn("cap pointer-events-auto relative", scrolled && "is-scrolled")}>
            <div
              className={cn(
                "hairline relative flex h-[60px] items-center justify-between rounded-full pr-2 pl-4 transition-[background-color,box-shadow] duration-500 sm:pl-5 md:backdrop-blur-xl md:backdrop-saturate-150",
                raised
                  ? "bg-white/95 shadow-[0_18px_44px_-20px_rgb(20_60_45/0.38),0_2px_6px_-2px_rgb(20_60_45/0.08)] md:bg-white/80"
                  : "bg-white/85 shadow-[0_12px_34px_-20px_rgb(20_60_45/0.32)] md:bg-white/60",
              )}
            >
              <div className="flex min-w-0 items-center gap-4 xl:gap-8">
                <Link href="/" aria-label="SLB Technologies home" className="shrink-0"><Logo height={40} className="h-9 sm:h-10" /></Link>
                <nav className="hidden items-center lg:flex" aria-label="Primary" onPointerEnter={loadPanel} onFocus={loadPanel} onMouseLeave={() => setHover(null)}>
                  {order.map(({ key: k, label }) => (
                    <button
                      key={k}
                      type="button"
                      onPointerEnter={(e) => onEnter(e, k)}
                      onClick={() => onToggle(k)}
                      aria-expanded={menu === k}
                      className={cn(navItem, menu === k || (k === "industries" && inIndustries) ? "text-ink" : "text-ink-soft hover:text-ink")}
                    >
                      {pill === k && pillEl}
                      {label}
                      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", menu === k && "rotate-180")} />
                    </button>
                  ))}
                  {links.map((l) => (
                    <a key={l.href} href={l.href} onPointerEnter={(e) => { if (e.pointerType === "mouse") { setHover(l.href); closeSoon(); } }} className={cn(navItem, "text-ink-soft hover:text-ink")}>
                      {pill === l.href && pillEl}
                      {l.label}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <a href="#contact" className="btn-mint hidden h-11 items-center rounded-full px-5 text-[14.5px] font-medium whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex"><span className="lg:hidden xl:inline">Book a discovery call</span><span className="hidden lg:inline xl:hidden">Book a call</span></a>
                <button type="button" onClick={() => setMobile((v) => !v)} className="btn-pearl inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}>
                  {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Desktop menus: a floating card under the capsule, the same width */}
            <AnimatePresence mode="wait">
              {menu && (
                <motion.div key={menu} initial={{ opacity: 0, y: -6, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.99 }} transition={{ duration: 0.3, ease }} onMouseEnter={() => openMenu(menu)} className="absolute inset-x-0 top-full hidden origin-top pt-2 lg:block">
                  <div className="hairline overflow-hidden rounded-[28px] bg-white/95 shadow-[0_40px_90px_-40px_rgb(20_60_45/0.45)] backdrop-blur-xl">
                    {menu === "industries" ? (
                      <IndustriesPanel onPick={() => setMenu(null)} />
                    ) : (
                      <div className={cn("grid gap-5 p-5", menus[menu].items.length === 4 ? "grid-cols-4" : "grid-cols-3")}>
                        {menus[menu].items.map((it, i) => (
                          <motion.a key={it.title} href={it.href} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} onClick={() => setMenu(null)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05, ease }} className="group block">
                            <Aurora tone={it.tone} className="hairline h-36 rounded-2xl">
                              <div className="glass absolute inset-x-[18%] top-[22%] bottom-[-12%] rounded-xl transition-transform duration-500 group-hover:-translate-y-2" />
                            </Aurora>
                            <div className="mt-3 flex items-start justify-between gap-3 px-1">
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
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phone menu: a floating card under the capsule */}
            <AnimatePresence>
              {mobile && (
                <motion.nav initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={{ duration: 0.3, ease }} className="absolute inset-x-0 top-full origin-top pt-2 lg:hidden" aria-label="Mobile">
                  <div className="hairline max-h-[calc(100svh-var(--topbar-h)-100px)] overflow-y-auto overscroll-contain rounded-[28px] bg-white px-5 py-1 shadow-[0_30px_80px_-30px_rgb(20_60_45/0.45)]">
                    {mobileLinks.map((item) =>
                      item.href.includes("#") ? (
                        <a key={item.label} href={item.href} onClick={() => setMobile(false)} className="block border-b border-line/70 py-4 text-[17px] text-ink">{item.label}</a>
                      ) : (
                        <Link key={item.label} href={item.href} onClick={() => setMobile(false)} className="flex items-center justify-between border-b border-line/70 py-4 text-[17px] text-ink">
                          {item.label}
                          <span className="rounded-full bg-sage px-2.5 py-0.5 text-[12px] text-brand-800">{industryCount} sectors</span>
                        </Link>
                      ),
                    )}
                    <div className="flex gap-2 pt-4 pb-4">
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
          </div>
        </div>
      </header>
    </>
  );
}
