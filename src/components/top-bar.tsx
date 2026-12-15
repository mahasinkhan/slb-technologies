"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

// Promises already made elsewhere on the site, shown in turn on wide screens.
const promises = ["Free 30-minute discovery call", "Fixed-scope proposals", "Replies within one working day"];

// London time, updated on the minute (one tiny update a minute, not every second).
function useLondonTime() {
  const [now, setNow] = useState<{ time: string; zone: string } | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "short" });
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const parts = fmt.formatToParts(new Date());
      const get = (k: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === k)?.value ?? "";
      setNow({ time: `${get("hour")}:${get("minute")}`, zone: get("timeZoneName") });
      timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return now;
}

// Type system for the bar: small-caps labels, quiet values, one hairline between groups.
const label = "font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase";
const value = "text-[13px] tracking-[-0.005em] text-ink tabular-nums";
const underline = "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]";
const divider = <span aria-hidden className="h-3 w-px bg-line" />;

// The slim bar above the main header. It slides away once the page is scrolled
// (the header moves up by --topbar-h) and its animations pause while it is hidden.
export function TopBar({ hidden }: { hidden: boolean }) {
  const london = useLondonTime();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(contact.email);
      ok = true;
    } catch {
      // Older browsers or blocked clipboard access: copy through a hidden text field instead
      const field = document.createElement("textarea");
      field.value = contact.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      field.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className={cn("relative bg-white/70", hidden && "is-paused")}>
      {/* hairline: neutral, with a soft mint-to-sky light travelling along it now and then */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-line/70">
        <span className="anim absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,#a6f3cc,#8fd8cf,#a9d6ee,transparent)] [animation:hairline-sweep_9s_ease-in-out_infinite]" />
      </div>

      <div className="container-x relative flex h-(--topbar-h) items-center justify-between gap-6">
        {/* left: live London time, then (wide screens) a promise that changes every few seconds */}
        <div className="flex min-w-0 items-center gap-5">
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-400/50 [animation-duration:2.8s]" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand-500" />
            </span>
            <span className={label}>London</span>
            <span className="font-mono text-[11.5px] tracking-[0.04em] text-ink tabular-nums">{london ? london.time : "--:--"}</span>
            <span className={cn(label, "hidden sm:inline")}>{london?.zone}</span>
          </span>
          <span className="hidden items-center gap-5 xl:flex">
            {divider}
            <a href="#contact" className="group flex items-center gap-2">
              <span aria-hidden className="block h-5 overflow-hidden">
                <span className="anim block [animation:promise-cycle_12s_var(--ease-out)_infinite]">
                  {[...promises, promises[0]].map((p, i) => (
                    <span key={i} className="flex h-5 items-center gap-2 whitespace-nowrap">
                      <span className="font-display text-[15px] leading-5 text-ink-soft italic">{p}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-brand-600 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  ))}
                </span>
              </span>
              <span className="sr-only">{promises.join(". ")}. Book a call.</span>
            </a>
          </span>
        </div>

        {/* right, tablets and up: label + value pairs */}
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          {phoneHref && (
            <>
              <a href={phoneHref} className="group flex items-center gap-2 whitespace-nowrap">
                <span className={cn(label, "hidden lg:inline")}>Call</span>
                <span className={cn(value, underline)}>{contact.phone}</span>
              </a>
              {divider}
            </>
          )}
          {whatsappHref && (
            <>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="group flex items-center gap-2 whitespace-nowrap">
                <span className={cn(label, "hidden lg:inline")}>Chat</span>
                <span className={cn(value, underline)}>WhatsApp</span>
                <ArrowUpRight className="-ml-1 h-3 w-3 text-ink/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </a>
              {divider}
            </>
          )}
          <span className="group/email relative flex items-center gap-1">
            <a href={`mailto:${contact.email}`} className="group flex items-center gap-2 whitespace-nowrap">
              <span className={cn(label, "hidden lg:inline")}>Email</span>
              <span className={cn(value, underline)}>{contact.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="relative flex h-6 w-6 items-center justify-center rounded-full text-ink/40 opacity-0 transition-all duration-300 group-hover/email:opacity-100 hover:bg-sage hover:text-ink focus-visible:opacity-100 pointer-coarse:opacity-100"
            >
              {copied ? <Check className="h-3 w-3 text-brand-600" strokeWidth={2.4} /> : <Copy className="h-3 w-3" strokeWidth={1.8} />}
              <span aria-hidden className={cn("pointer-events-none absolute top-full right-0 z-10 mt-2 rounded-md bg-ink px-2 py-1 text-[11px] whitespace-nowrap text-white shadow-soft transition-all duration-300", copied ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0")}>
                Email copied
              </span>
            </button>
            <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
          </span>
        </div>

        {/* phones: three quiet text links */}
        <div className="flex shrink-0 items-center md:hidden">
          {phoneHref && (
            <>
              <a href={phoneHref} aria-label={`Call ${contact.phone}`} className={cn(label, "flex h-(--topbar-h) items-center px-2 text-ink")}>Call</a>
              {divider}
            </>
          )}
          {whatsappHref && (
            <>
              <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={cn(label, "flex h-(--topbar-h) items-center px-2 text-ink")}>WhatsApp</a>
              {divider}
            </>
          )}
          <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`} className={cn(label, "flex h-(--topbar-h) items-center pl-2 text-ink")}>
            {phoneHref ? "Email" : contact.email}
          </a>
        </div>
      </div>
    </div>
  );
}
