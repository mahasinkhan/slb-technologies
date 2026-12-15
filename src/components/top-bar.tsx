"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { contact, phoneHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

// Promises already made elsewhere on the site, cycled gently on wide screens.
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

const sep = <span aria-hidden className="h-3.5 w-px bg-line" />;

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
    <div className={cn("relative bg-[#f3f9f6]", hidden && "is-paused")}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(191_238_219/0.35),transparent_35%,transparent_65%,rgb(169_214_238/0.3))]" />
      {/* hairline drawn inside the bar, so nothing peeks out when the header slides up */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line/70" />
      <div className="container-x relative flex h-(--topbar-h) items-center justify-between gap-4 text-[12.5px] text-ink-soft">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-400/60 [animation-duration:2.6s]" />
              <span className="relative h-2 w-2 rounded-full bg-brand-500" />
            </span>
            <span>London</span>
            <span className="font-mono text-[12px] text-ink tabular-nums">{london ? london.time : "--:--"}</span>
            <span className="text-[11px] text-muted">{london?.zone}</span>
          </span>
          <span className="hidden lg:contents">
            {sep}
            <span aria-hidden className="block h-[18px] overflow-hidden">
              <span className="anim block [animation:promise-cycle_12s_var(--ease-out)_infinite]">
                {[...promises, promises[0]].map((p, i) => (
                  <span key={i} className="flex h-[18px] items-center whitespace-nowrap">{p}</span>
                ))}
              </span>
            </span>
            <span className="sr-only">{promises.join(". ")}.</span>
          </span>
        </div>

        {/* Tablets and up: full details */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <span className="flex items-center gap-1">
            <a href={`mailto:${contact.email}`} className="link-underline flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-ink">
              <Mail className="h-3.5 w-3.5 text-brand-700" strokeWidth={1.8} />
              {contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="relative flex h-6 w-6 items-center justify-center rounded-md text-ink/40 transition-colors hover:bg-white hover:text-ink"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-brand-600" strokeWidth={2.2} /> : <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />}
              <span aria-hidden className={cn("pointer-events-none absolute top-full right-0 z-10 mt-2 rounded-md bg-ink px-2 py-1 text-[11px] whitespace-nowrap text-white shadow-soft transition-all duration-300", copied ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0")}>
                Email copied
              </span>
            </button>
            <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
          </span>
          {phoneHref && (
            <>
              {sep}
              <a href={phoneHref} className="link-underline flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-ink">
                <Phone className="h-3.5 w-3.5 text-brand-700" strokeWidth={1.8} />
                {contact.phone}
              </a>
            </>
          )}
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="hairline flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[12px] whitespace-nowrap text-brand-800 shadow-soft transition-all duration-300 hover:-translate-y-px hover:bg-white">
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.9} />
              WhatsApp us
            </a>
          )}
        </div>

        {/* Phones: one-tap buttons */}
        <div className="flex shrink-0 items-center gap-0.5 md:hidden">
          {phoneHref && (
            <a href={phoneHref} aria-label={`Call ${contact.phone}`} className="flex h-8 w-8 items-center justify-center rounded-full text-brand-700 transition-colors active:bg-white">
              <Phone className="h-4 w-4" strokeWidth={1.8} />
            </a>
          )}
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="flex h-8 w-8 items-center justify-center rounded-full text-brand-700 transition-colors active:bg-white">
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
            </a>
          )}
          <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`} className="flex h-8 items-center gap-1.5 rounded-full px-2 text-brand-700 transition-colors active:bg-white">
            <Mail className="h-4 w-4" strokeWidth={1.8} />
            {!phoneHref && <span className="text-[12px] text-ink-soft">{contact.email}</span>}
          </a>
        </div>
      </div>
    </div>
  );
}
