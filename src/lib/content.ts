// All site copy lives here so it can be edited without touching layout code.
// Keep this file pure ASCII: use \u2014 style escapes for typography.

export const site = {
  name: "SLB Technologies",
  legalName: "SL Brothers Ltd",
  tagline: "Engineering intelligent software for education, enterprise and research.",
  description:
    "SLB Technologies, a trading name of SL Brothers Ltd in London, builds AI agents, voice agents, WhatsApp automation, AI lead generation and the web and mobile software around them.",
  url: "https://slbtechnologies.com",
  // TODO: replace with the real inbox before going live
  email: "hello@slbtechnologies.com",
  companyNo: "16804263",
  address: "167-169 Great Portland Street, 5th Floor, London W1W 5PF",
  founded: 2025,
};

// Hero image: "A blue capsule connected to thin lines passing through a series of glass panels"
// by Novoto Studio for Google DeepMind's Visualising AI project, on Unsplash:
// https://unsplash.com/photos/blue-capsule-and-glass-data-panels-4QVqSh4VvP4
// Free to use under the Unsplash License. The update script downloads it to /public/images/hero-glass.jpg;
// if that file is missing the site loads the same image from Unsplash (fallback).
// To use your own image, put it in /public/images and change src.
export const heroImage = {
  src: "/images/hero-glass.jpg",
  fallback: "https://images.unsplash.com/photo-1665690399857-9de8bbbeb108?auto=format&fit=crop&w=2880&q=85",
  alt: "Frosted glass panels with a glowing capsule passing through them",
  credit: "Image: Novoto Studio for Google DeepMind, via Unsplash",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Products", href: "#products" },
  { label: "How we work", href: "#approach" },
  { label: "FAQ", href: "#faq" },
];

// Solutions: who we build software for. `services` are service page slugs (src/lib/services.ts).
export const audiences = [
  {
    key: "startups",
    tab: "Startups",
    title: "Launch your product",
    body: "From idea to a working web or mobile product: scoped, designed, built and launched, with AI where it genuinely helps.",
    points: ["MVP scoped, designed and built", "Web and mobile from one codebase", "You own the code from day one"],
    services: ["web-applications", "mobile-apps", "agentic-ai"],
    cta: "Plan my product",
  },
  {
    key: "growing",
    tab: "Growing businesses",
    title: "Automate and scale operations",
    body: "Replace spreadsheets and manual follow-up with a CRM, automation and AI agents connected to the tools you already use.",
    points: ["CRM built around your sales process", "WhatsApp and voice automation", "More qualified leads from AI and SEO"],
    services: ["crm", "whatsapp-automation", "ai-lead-generation", "seo"],
    cta: "Automate my operations",
  },
  {
    key: "enterprise",
    tab: "Enterprises",
    title: "Modernise with AI, safely",
    body: "AI agents, automation and new platforms added to the systems you already run, with verification, audit trails and security built in.",
    points: ["AI agents with guardrails and review", "Integrations with your existing stack", "Security and data protection by design"],
    services: ["agentic-ai", "ai-voice-agents", "web-applications"],
    cta: "Book a consultation",
  },
] as const;

export const products = [
  {
    name: "TrainifyHUB",
    kind: "Learning platform",
    status: "Live",
    body: "A full learning management system for training providers: courses, learners, progress tracking and certification in one place.",
    points: ["Courses and learner records", "Progress tracking", "Certificates on completion"],
    href: "https://trainifyhub.co.uk",
    domain: "trainifyhub.co.uk",
  },
  {
    name: "Assessora",
    kind: "Remote examination",
    status: "Live",
    body: "Secure online examinations, fully invigilated. Runs assessments end to end and monitors exams delivered on awarding-body portals.",
    points: ["Browser-based monitoring, nothing to install", "Optional locked-down desktop app", "Timestamped audit trail for reviewers"],
    href: "https://assessora.slbrothers.co.uk",
    domain: "assessora.slbrothers.co.uk",
  },
  {
    name: "SnapSearch",
    kind: "U-CAP search engine",
    status: "In development",
    body: "Find accredited training, compared and ranked. Natural-language search across UK training providers, ranked by checked accreditation data, not reviews or paid placement.",
    points: ["Verified against official registers", "Expired accreditations filtered out", "Price, dates and location side by side"],
    href: "https://snapsearch.uk",
    domain: "snapsearch.uk",
  },
];

export const facts = [
  { value: "3", label: "Specialist divisions", note: "Education, AI & Software, Research" },
  { value: "3", label: "Own platforms", note: "TrainifyHUB, Assessora, SnapSearch" },
  { value: "2025", label: "Founded in London", note: "Great Portland Street, W1W" },
];

export const capabilities = [
  "AI Agents",
  "Voice Agents",
  "WhatsApp Automation",
  "Lead Generation",
  "Web Apps",
  "Mobile Apps",
  "Cloud & DevOps",
  "Cybersecurity",
];

export const faqs = [
  {
    q: "What does SLB Technologies actually do?",
    a: "We build AI agents, voice agents, WhatsApp automations and AI lead generation, alongside web and mobile apps, custom software and IT consulting. One team covers strategy, design, engineering, cloud and ongoing support.",
  },
  {
    q: "Who do you work with?",
    a: "Founders turning an idea into a product, companies adding AI to systems they already run, and education and training providers. By sector, we work across healthcare and life sciences, hotels, travel and restaurants, food and drink, real estate and construction, manufacturing and logistics, financial and professional services, retail, education and automotive. See the Industries page for what we build in each.",
  },
  {
    q: "How is SLB related to SL Brothers Ltd?",
    a: "SLB Technologies is a trading name of SL Brothers Ltd, a London-based technology and research company. SL Brothers is the parent; SLB Technologies is how we deliver client work.",
  },
  {
    q: "Can your AI voice agents answer our phone calls?",
    a: "Yes. Our voice agents answer inbound calls, make outbound calls, book appointments and pass complex calls to your team with a full summary. They can work in several languages.",
  },
  {
    q: "Do you build WhatsApp automations on the official API?",
    a: "Yes. We build on the official WhatsApp Business (Cloud) API, so your number stays compliant, and connect it to your booking, order or CRM systems.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope. After a short discovery call we send a fixed-scope proposal with a clear price and timeline, so there are no surprises.",
  },
  {
    q: "How long does a typical build take?",
    a: "A focused first version usually takes a few weeks to a few months. You see working software every week, not just at the end.",
  },
  {
    q: "Do we own the code?",
    a: "Yes. Your code lives in your repositories from day one, and the intellectual property for client work is yours.",
  },
  {
    q: "How do you keep AI features safe and reliable?",
    a: "Every AI feature ships with evaluation, guardrails and human review where it matters. Our Research division works specifically on verifying AI outputs before they are allowed to act.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. We monitor, maintain and improve what we build, and can stay on as your long-term engineering partner.",
  },
];

// Headline AI services, each shown with its own live animation
export const aiServices = [
  {
    key: "agents",
    title: "AI Agents",
    body: "Digital workers that read, decide and act across your tools \u2014 inboxes, CRMs and spreadsheets \u2014 with guardrails and human sign-off.",
    tags: ["Workflow automation", "CRM & inbox", "Human-in-the-loop"],
  },
  {
    key: "voice",
    title: "AI Voice Agents",
    body: "Natural phone agents that answer calls 24/7, book appointments, qualify callers and hand over to your team when needed.",
    tags: ["Inbound & outbound", "Bookings", "Multilingual"],
  },
  {
    key: "whatsapp",
    title: "WhatsApp Automation",
    body: "Official WhatsApp Business API bots for bookings, orders, support and reminders \u2014 connected to your systems.",
    tags: ["Business API", "Bookings & orders", "Broadcasts"],
  },
  {
    key: "leads",
    title: "AI Lead Generation",
    body: "Find, enrich and qualify prospects automatically, then follow up with personalised outreach your sales team can close.",
    tags: ["Prospecting", "Enrichment", "Smart follow-up"],
  },
] as const;

// Software and IT consultancy services
export const itServices = [
  { icon: "web", title: "Web Apps & SaaS", body: "Fast, secure web platforms and SaaS products." },
  { icon: "mobile", title: "Mobile Apps", body: "iOS and Android apps from one shared codebase." },
  { icon: "custom", title: "Custom Software", body: "Portals, dashboards and internal tools shaped to your process." },
  { icon: "chat", title: "AI Chatbots & Knowledge", body: "Assistants trained on your documents, policies and products." },
  { icon: "strategy", title: "IT & AI Consulting", body: "Roadmaps, audits and a clear plan for where AI pays off." },
  { icon: "cloud", title: "Cloud & DevOps", body: "Cloud set-up, automated releases, monitoring and cost control." },
  { icon: "security", title: "Cybersecurity", body: "Security reviews, hardening and data protection by design." },
  { icon: "data", title: "Data & Integrations", body: "APIs, payments and pipelines that connect your systems." },
  { icon: "design", title: "UI/UX Design", body: "Product design and design systems your users enjoy." },
  { icon: "support", title: "Support & Maintenance", body: "Monitoring, updates and improvements after launch." },
  { icon: "team", title: "Dedicated Teams", body: "Engineers who join your team for as long as you need." },
  { icon: "ecommerce", title: "E-commerce", body: "Online stores, marketplaces and checkout that convert." },
] as const;
