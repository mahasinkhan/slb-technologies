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
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Products", href: "#products" },
  { label: "How we work", href: "#approach" },
  { label: "FAQ", href: "#faq" },
];

export const audiences = [
  {
    key: "startups",
    tab: "Founders & Startups",
    title: "From idea to launch, without the guesswork",
    body: "We turn an idea into a working product quickly \u2014 designed, built and launched by one senior team, with AI where it genuinely helps.",
    points: ["MVP in weeks, not quarters", "Design, build and launch under one roof", "You own the code from day one"],
    cta: "Plan my product",
    visual: "bars",
  },
  {
    key: "enterprise",
    tab: "Enterprises",
    title: "Modernise with AI, safely",
    body: "We add AI agents, automation and new platforms to the systems you already run \u2014 with verification, audit trails and security built in.",
    points: ["AI agents with guardrails and review", "Integrations with your existing stack", "Security and data protection by design"],
    cta: "Talk to an engineer",
    visual: "nodes",
  },
  {
    key: "education",
    tab: "Education Providers",
    title: "Learning platforms that scale",
    body: "The team behind TrainifyHUB builds learning management, online exams and certification for training providers of every size.",
    points: ["LMS, assessments and certificates", "Built on our proven TrainifyHUB platform", "Reporting your auditors will like"],
    cta: "See TrainifyHUB",
    visual: "rings",
  },
] as const;

export const products = [
  {
    name: "TrainifyHUB",
    kind: "Learning platform",
    body: "A full learning management system for UK training providers: courses, learners, progress tracking and certification in one place.",
    href: "https://trainifyhub.co.uk",
  },
  {
    name: "Exam Portal",
    kind: "Assessment SaaS",
    body: "A multi-tenant online examination platform with question banks, timed tests, results and analytics.",
    href: "#contact",
  },
];

export const facts = [
  { value: "3", label: "Specialist divisions", note: "Education, AI & Software, Research" },
  { value: "4", label: "AI services", note: "Agents, voice, WhatsApp, lead generation" },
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
  { icon: "team", title: "Dedicated Teams", body: "Senior engineers who join your team for as long as you need." },
  { icon: "ecommerce", title: "E-commerce", body: "Online stores, marketplaces and checkout that convert." },
] as const;
