import {
  ArrowUpRight, Bot, Calendar, Check, CheckCheck, FileText, Globe, Inbox, LayoutDashboard, Mail, MapPin,
  Package, PhoneCall, Search, Settings, ShieldCheck, Users, type LucideIcon,
} from "lucide-react";
import type { ServiceVisualKey } from "@/lib/services";
import { cn } from "@/lib/utils";

// Code-drawn product interfaces, one per service. Server-rendered, CSS animations only, and all
// labelled as examples: names and figures inside them are illustrative.

const at = (k: number, base = 0.4, step = 0.18) => ({ animationDelay: `${base + k * step}s` });

function Window({ title, icon: Icon, right, children, className }: { title: string; icon: LucideIcon; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative bg-white text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-brand text-white"><Icon className="h-3.5 w-3.5" strokeWidth={2} /></span>
          <span className="truncate text-[13px] font-semibold">{title}</span>
        </span>
        {right}
      </div>
      {children}
    </div>
  );
}

const Live = ({ label = "Live" }: { label?: string }) => (
  <span className="t-label-sm flex shrink-0 items-center gap-1.5 text-ink-soft"><span className="h-1.5 w-1.5 bg-brand [animation:pulse-dot_1.6s_ease-in-out_infinite]" />{label}</span>
);

/* 1. Agentic AI: an agent run with tool steps and a human approval */
function AgenticVisual() {
  const steps = [
    { icon: Inbox, text: "Read new client email", meta: "Inbox" },
    { icon: FileText, text: "Extract 3 documents", meta: "Files" },
    { icon: ShieldCheck, text: "Check against onboarding policy", meta: "Rules" },
    { icon: Users, text: "Create client record", meta: "CRM" },
  ];
  return (
    <Window title="Agent run: client onboarding" icon={Bot} right={<Live label="Running" />}>
      <ol className="px-4 pt-4">
        {steps.map((s, k) => (
          <li key={s.text} className="demo-pop relative flex items-center gap-3 pb-4" style={at(k)}>
            {k < steps.length && <span aria-hidden className="absolute top-8 bottom-0 left-[13px] w-px bg-line" />}
            <span className="relative flex h-7 w-7 shrink-0 items-center justify-center border border-line bg-surface"><s.icon className="h-3.5 w-3.5 text-ink" strokeWidth={1.8} /></span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-ink">{s.text}</span>
            <span className="t-label-sm hidden text-ink-soft sm:inline">{s.meta}</span>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand-deep"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>
          </li>
        ))}
      </ol>
      <div className="demo-pop mx-4 mb-4 border-l-[3px] border-brand bg-surface p-4" style={at(4)}>
        <p className="t-label-sm text-brand">Needs your approval</p>
        <p className="mt-1.5 text-[13.5px] font-semibold">Send welcome pack and open the account?</p>
        <div className="mt-3 flex gap-2">
          <span className="bg-brand px-3 py-1.5 text-[11px] font-bold tracking-[0.04em] text-white uppercase">Approve</span>
          <span className="border border-ink/20 bg-white px-3 py-1.5 text-[11px] font-bold tracking-[0.04em] uppercase">Review</span>
        </div>
      </div>
    </Window>
  );
}

/* 2. Voice: a live call with waveform, transcript and the summary written to the CRM */
function VoiceVisual() {
  const lines = [
    { who: "Caller", text: "Hi, can I move my appointment to Friday?" },
    { who: "Agent", text: "Of course. I have 10:30 or 2:15 on Friday." },
    { who: "Caller", text: "10:30, please." },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-[1.35fr_1fr]">
      <Window title="Inbound call" icon={PhoneCall} right={<span className="t-label-sm tabular-nums text-ink-soft">01:42</span>}>
        <div className="flex h-14 items-center gap-[3px] px-4" aria-hidden>
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="w-[3px] origin-center" style={{ height: `${20 + ((i * 37) % 75)}%`, background: i % 6 === 0 ? "#17707f" : "#1c1c1c", animation: `wave ${0.8 + ((i * 13) % 7) / 10}s ease-in-out ${(i % 9) * 0.07}s infinite alternate` }} />
          ))}
        </div>
        <div className="space-y-2.5 border-t border-line px-4 py-4">
          {lines.map((l, k) => (
            <p key={k} className="demo-pop text-[13px] leading-snug" style={at(k, 0.5, 0.6)}>
              <span className={cn("t-label-sm mr-2", l.who === "Agent" ? "text-brand" : "text-ink-soft")}>{l.who}</span>{l.text}
            </p>
          ))}
        </div>
      </Window>
      <div className="demo-pop flex flex-col bg-white p-4 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]" style={at(3, 0.5, 0.6)}>
        <p className="t-label-sm text-ink-soft">Call summary</p>
        <dl className="mt-3 space-y-3 text-[13px]">
          {[["Intent", "Reschedule"], ["Booked", "Fri 10:30"], ["Sent", "SMS confirmation"], ["CRM", "Record updated"]].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
              <dt className="text-ink-soft">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="t-label-sm mt-auto flex items-center gap-2 pt-4 text-brand"><Check className="h-3.5 w-3.5" strokeWidth={3} />Resolved without a transfer</span>
      </div>
    </div>
  );
}

/* 3. WhatsApp: a square phone with a booking conversation and a system card beside it */
function WhatsAppVisual() {
  return (
    <div className="relative flex items-end justify-center gap-4">
      <div className="w-[270px] shrink-0 border-[6px] border-[#0b1416] bg-[#eef6f9] text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]">
        <div className="flex items-center gap-2.5 bg-brand-deep px-3 py-3 text-white">
          <span className="flex h-8 w-8 items-center justify-center bg-brand text-[11px] font-bold">YB</span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold">Your Business</span>
            <span className="block text-[10.5px] text-white/60">Business account</span>
          </span>
        </div>
        <div className="space-y-2 px-3 py-4 text-[12.5px] leading-snug">
          <p className="demo-pop ml-auto max-w-[80%] bg-brand-deep px-3 py-2 text-white" style={at(0)}>Hi, do you have a table for 4 tonight?</p>
          <p className="demo-pop max-w-[85%] border-l-[3px] border-brand bg-white px-3 py-2" style={at(1)}>Yes. We have 7:00pm or 8:30pm. Which would you like?</p>
          <div className="demo-pop grid grid-cols-2 gap-1.5" style={at(2)}>
            <span className="border border-ink/15 bg-white py-1.5 text-center text-[12px] font-semibold text-brand">7:00pm</span>
            <span className="border border-ink/15 bg-white py-1.5 text-center text-[12px] font-semibold text-brand">8:30pm</span>
          </div>
          <p className="demo-pop ml-auto max-w-[80%] bg-brand-deep px-3 py-2 text-white" style={at(3)}>7:00pm please</p>
          <div className="demo-pop max-w-[85%] bg-white px-3 py-2.5" style={at(4)}>
            <p className="t-label-sm text-brand">Booking confirmed</p>
            <p className="mt-1 font-semibold">Table for 4, tonight 7:00pm</p>
            <p className="mt-0.5 flex items-center justify-end gap-1 text-[10.5px] text-ink-soft">19:02 <CheckCheck className="h-3 w-3 text-brand" /></p>
          </div>
        </div>
      </div>
      <div className="demo-pop mb-10 hidden w-[200px] bg-white p-4 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] sm:block" style={at(5)}>
        <p className="t-label-sm text-ink-soft">Reservation system</p>
        <p className="mt-2 text-[13.5px] font-semibold">New booking added</p>
        <ul className="mt-3 space-y-2 text-[12px]">
          <li className="flex justify-between border-b border-line pb-2"><span className="text-ink-soft">Covers</span><span className="font-semibold">4</span></li>
          <li className="flex justify-between border-b border-line pb-2"><span className="text-ink-soft">Time</span><span className="font-semibold">19:00</span></li>
          <li className="flex justify-between"><span className="text-ink-soft">Reminder</span><span className="font-semibold">17:00</span></li>
        </ul>
      </div>
    </div>
  );
}

/* 4. Lead generation: scored prospect list and an outreach sequence */
function LeadsVisual() {
  const rows = [
    { name: "Arden Logistics", sector: "Logistics", score: 92, signal: "Hiring ops staff", status: "Meeting" },
    { name: "Kestrel Dental Group", sector: "Healthcare", score: 86, signal: "New clinic opened", status: "Replied" },
    { name: "Morrow & Pike", sector: "Legal", score: 78, signal: "Site relaunch", status: "Sequence" },
    { name: "Quayside Foods", sector: "Food", score: 71, signal: "New distributor", status: "Sequence" },
  ];
  return (
    <Window title="Prospects: ideal customer fit" icon={Users} right={<span className="t-label-sm text-ink-soft">Example</span>}>
      <div className="t-label-sm grid grid-cols-[1.6fr_1fr_0.8fr] gap-3 border-b border-line bg-surface px-4 py-2 text-ink-soft sm:grid-cols-[1.6fr_1fr_1.1fr_0.8fr]">
        <span>Company</span><span>Fit</span><span className="hidden sm:block">Signal</span><span>Status</span>
      </div>
      <ul>
        {rows.map((r, k) => (
          <li key={r.name} className="demo-pop grid grid-cols-[1.6fr_1fr_0.8fr] items-center gap-3 border-b border-line px-4 py-3 text-[12.5px] sm:grid-cols-[1.6fr_1fr_1.1fr_0.8fr]" style={at(k)}>
            <span className="min-w-0"><span className="block truncate font-semibold">{r.name}</span><span className="block text-[11px] text-ink-soft">{r.sector}</span></span>
            <span className="flex items-center gap-2"><span className="h-1.5 flex-1 bg-line"><span className="block h-full origin-left bg-brand [animation:bar-grow_1s_var(--ease-out)_both]" style={{ width: `${r.score}%`, animationDelay: `${0.6 + k * 0.18}s` }} /></span><span className="w-6 text-right font-semibold tabular-nums">{r.score}</span></span>
            <span className="hidden truncate text-ink-soft sm:block">{r.signal}</span>
            <span className={cn("t-label-sm justify-self-start px-1.5 py-0.5", r.status === "Meeting" ? "bg-brand text-white" : r.status === "Replied" ? "bg-brand-deep text-white" : "bg-surface text-ink")}>{r.status}</span>
          </li>
        ))}
      </ul>
      <div className="demo-pop flex items-center gap-2 px-4 py-4" style={at(4)}>
        {[{ i: Mail, t: "Email" }, { i: Globe, t: "LinkedIn" }, { i: Mail, t: "Follow-up" }, { i: Calendar, t: "Meeting" }].map((s, k) => (
          <span key={s.t} className="flex flex-1 items-center gap-2">
            <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center", k === 3 ? "bg-brand text-white" : "bg-brand-deep text-white")}><s.i className="h-3.5 w-3.5" /></span>
            <span className="t-label-sm hidden text-ink-soft md:inline">{s.t}</span>
            {k < 3 && <span aria-hidden className="h-px flex-1 bg-line" />}
          </span>
        ))}
      </div>
    </Window>
  );
}

/* 5. Web applications: a browser window with a dashboard */
function WebVisual() {
  const bars = [38, 52, 44, 61, 58, 72, 66, 80, 74, 88, 83, 95];
  return (
    <div className="bg-white text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
      <div className="flex items-center gap-3 border-b border-line bg-surface px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden><span className="h-2.5 w-2.5 bg-brand" /><span className="h-2.5 w-2.5 bg-night/25" /><span className="h-2.5 w-2.5 bg-night/25" /></span>
        <span className="flex-1 truncate border border-line bg-white px-3 py-1 text-[11.5px] text-ink-soft">app.yourcompany.com/dashboard</span>
      </div>
      <div className="grid grid-cols-[44px_1fr] sm:grid-cols-[150px_1fr]">
        <nav className="border-r border-line bg-brand-deep py-3 text-white/70">
          {[LayoutDashboard, Users, Package, FileText, Settings].map((I, k) => (
            <span key={k} className={cn("flex items-center gap-2.5 px-3 py-2 text-[12px]", k === 0 && "bg-white/10 text-white")}>
              <I className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span className="hidden sm:inline">{["Overview", "Customers", "Orders", "Reports", "Settings"][k]}</span>
            </span>
          ))}
        </nav>
        <div className="p-4">
          <div className="grid grid-cols-3 gap-px bg-line">
            {[["Orders", "1,284"], ["Revenue", "\u00a348.2k"], ["Active users", "3,906"]].map(([k, v], i) => (
              <div key={k} className="demo-pop bg-white p-3" style={at(i)}>
                <p className="t-label-sm text-ink-soft">{k}</p>
                <p className="mt-1 text-[18px] font-semibold tracking-[-0.02em] tabular-nums">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 border border-line p-3">
            <p className="t-label-sm text-ink-soft">Orders per month</p>
            <div className="mt-3 flex h-28 items-end gap-1.5 overflow-hidden" aria-hidden>
              {bars.map((h, i) => <span key={i} className="flex-1 origin-bottom [animation:rise_0.9s_var(--ease-out)_both]" style={{ height: `${h}%`, background: i === bars.length - 1 ? "#17707f" : "#1c1c1c", animationDelay: `${0.5 + i * 0.05}s` }} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Mobile apps: two square-cornered phones, a home screen and order tracking */
function MobileVisual() {
  const Phone = ({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
    <div className={cn("w-[210px] shrink-0 border-[6px] border-[#0b1416] bg-white text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]", className)} style={style}>
      <div className="flex justify-between bg-white px-3 pt-2 text-[10px] font-semibold"><span>9:41</span><span className="flex gap-1" aria-hidden><span className="h-2 w-3 bg-brand-deep" /><span className="h-2 w-2 bg-brand-deep" /></span></div>
      {children}
    </div>
  );
  return (
    <div className="flex items-end justify-center gap-4">
      <Phone className="demo-pop" style={at(0)}>
        <div className="px-3 pt-3 pb-4">
          <p className="text-[11px] text-ink-soft">Good morning</p>
          <p className="text-[16px] font-semibold tracking-[-0.01em]">Sam</p>
          <div className="mt-3 bg-brand p-3 text-white">
            <p className="t-label-sm text-white/75">Rewards</p>
            <p className="mt-1 text-[20px] font-semibold">240 pts</p>
            <div className="mt-2 h-1 bg-white/30"><span className="block h-full w-2/3 bg-white" /></div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {["Order", "Book", "Offers", "Account"].map((t) => <span key={t} className="border border-line py-2.5 text-center text-[11px] font-semibold">{t}</span>)}
          </div>
        </div>
        <div className="grid grid-cols-4 border-t border-line py-2">
          {[0, 1, 2, 3].map((k) => <span key={k} className={cn("mx-auto h-1.5 w-1.5", k === 0 ? "bg-brand" : "bg-night/25")} />)}
        </div>
      </Phone>
      <Phone className="demo-pop mb-8 hidden sm:block" style={at(2)}>
        <div className="px-3 pt-3 pb-4">
          <p className="text-[16px] font-semibold tracking-[-0.01em]">Your order</p>
          <p className="text-[11px] text-ink-soft">Arriving in 12 min</p>
          <ol className="mt-4 space-y-3">
            {["Order placed", "Preparing", "Out for delivery", "Delivered"].map((t, k) => (
              <li key={t} className="flex items-center gap-2.5 text-[12px]">
                <span className={cn("flex h-5 w-5 items-center justify-center", k < 2 ? "bg-brand-deep text-white" : k === 2 ? "bg-brand text-white" : "border border-line")}>{k < 2 && <Check className="h-3 w-3" strokeWidth={3} />}{k === 2 && <MapPin className="h-3 w-3" />}</span>
                <span className={k > 2 ? "text-ink-soft" : "font-semibold"}>{t}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 h-20 bg-surface [background-image:linear-gradient(rgb(12_40_46/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(12_40_46/0.08)_1px,transparent_1px)] [background-size:14px_14px]">
            <span className="relative top-8 left-24 block h-3 w-3 bg-brand [animation:pulse-dot_1.4s_ease-in-out_infinite]" />
          </div>
        </div>
      </Phone>
    </div>
  );
}

/* 7. CRM: a pipeline board */
function CrmVisual() {
  const cols = [
    { name: "New", deals: [["Arden Logistics", "\u00a312,000"], ["Kestrel Dental", "\u00a38,500"]] },
    { name: "Qualified", deals: [["Morrow & Pike", "\u00a324,000"], ["Quayside Foods", "\u00a39,800"]] },
    { name: "Proposal", deals: [["Linden Homes", "\u00a338,000"]] },
    { name: "Won", deals: [["Harbour Clinic", "\u00a316,500"]] },
  ];
  return (
    <Window title="Sales pipeline" icon={Users} right={<span className="t-label-sm text-ink-soft">Example</span>}>
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {cols.map((c, ci) => (
          <div key={c.name} className="bg-surface p-2.5">
            <p className="t-label-sm flex items-center justify-between px-0.5 pb-2 text-ink"><span>{c.name}</span><span className="text-ink-soft">{c.deals.length}</span></p>
            <div className="space-y-2">
              {c.deals.map(([n, v], di) => (
                <div key={n} className={cn("demo-pop bg-white p-2.5", ci === 3 && "border-l-[3px] border-brand")} style={at(ci * 2 + di, 0.4, 0.12)}>
                  <p className="truncate text-[12px] font-semibold">{n}</p>
                  <p className="mt-1 flex items-center justify-between text-[11.5px]">
                    <span className="font-semibold tabular-nums">{v}</span>
                    <span className="flex h-5 w-5 items-center justify-center bg-brand-deep text-[9px] font-bold text-white">{n.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="demo-pop flex items-center gap-3 border-t border-line px-4 py-3 text-[12.5px]" style={at(7, 0.4, 0.12)}>
        <Bot className="h-4 w-4 shrink-0 text-brand" />
        <span className="text-ink-soft"><span className="font-semibold text-ink">Next step:</span> follow up with Morrow &amp; Pike, proposal viewed twice today.</span>
      </div>
    </Window>
  );
}

/* 8. SEO: a search result and an organic traffic trend */
function SeoVisual() {
  const pts = [8, 10, 9, 14, 16, 15, 21, 26, 25, 33, 38, 46];
  const max = 50;
  const path = pts.map((v, i) => `${(i / (pts.length - 1)) * 300},${100 - (v / max) * 100}`).join(" ");
  return (
    <div className="grid gap-3">
      <Window title="Search results" icon={Search} right={<span className="t-label-sm text-ink-soft">Example</span>}>
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 border border-line px-3 py-2 text-[12.5px]"><Search className="h-3.5 w-3.5 text-ink-soft" />custom crm development for estate agents</div>
          <div className="demo-pop mt-3 border-l-[3px] border-brand bg-surface px-3 py-2.5" style={at(0)}>
            <p className="text-[11px] text-ink-soft">yourcompany.com &rsaquo; services &rsaquo; property-crm</p>
            <p className="mt-0.5 text-[14px] font-semibold text-brand">Property CRM for Estate Agents | Your Company</p>
            <p className="mt-0.5 text-[12px] text-ink-soft">Applicants, viewings and offers in one place. Book a demo.</p>
          </div>
          <div className="mt-3 space-y-2 opacity-60" aria-hidden>
            <span className="block h-2 w-2/3 bg-line" /><span className="block h-2 w-5/6 bg-line" />
          </div>
        </div>
      </Window>
      <div className="demo-pop bg-white p-4 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]" style={at(2)}>
        <div className="flex items-baseline justify-between">
          <p className="t-label-sm text-ink-soft">Organic clicks, 12 months</p>
          <p className="t-label-sm flex items-center gap-1 text-brand"><ArrowUpRight className="h-3.5 w-3.5" />Trending up</p>
        </div>
        <svg viewBox="0 0 300 100" className="mt-3 h-24 w-full" preserveAspectRatio="none" aria-hidden>
          {[25, 50, 75].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#dbe7ec" strokeWidth="1" />)}
          <polygon points={`0,100 ${path} 300,100`} fill="rgb(23 112 127 / 0.08)" />
          <polyline points={path} fill="none" stroke="#17707f" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

const visuals: Record<ServiceVisualKey, () => React.ReactNode> = {
  agentic: AgenticVisual, voice: VoiceVisual, whatsapp: WhatsAppVisual, leads: LeadsVisual,
  web: WebVisual, mobile: MobileVisual, crm: CrmVisual, seo: SeoVisual,
};

// The framed panel used on service pages: light stage, dot grid, red corner block.
export function ServiceVisual({ kind, caption = true }: { kind: ServiceVisualKey; caption?: boolean }) {
  const V = visuals[kind];
  return (
    <div className="relative overflow-hidden border border-line bg-[#e6f1f5] p-5 sm:p-9">
      <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgb(12_40_46/0.10)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden className="absolute top-0 right-0 h-20 w-20 bg-brand sm:h-24 sm:w-24" />
      <div className="relative"><V /></div>
      {caption && <p className="t-label-sm relative mt-5 text-center text-muted">Example interface</p>}
    </div>
  );
}

