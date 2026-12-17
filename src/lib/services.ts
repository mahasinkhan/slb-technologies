// Service pages (/services and /services/[slug]). All copy lives here. Keep this file pure ASCII.
// Nothing here names a client or quotes a result: every example is a description of what we build.

import type { ServiceKey } from "./industries";

export type ServiceGroupKey = "ai" | "software" | "growth";

export const serviceGroups: { key: ServiceGroupKey; label: string; body: string }[] = [
  { key: "ai", label: "AI & Automation", body: "Agents that read, decide and act, on the phone, on WhatsApp and across your tools." },
  { key: "software", label: "Software & Platforms", body: "The web apps, mobile apps and CRM systems your teams and customers use every day." },
  { key: "growth", label: "Growth & Visibility", body: "Find the right prospects and get found by the right buyers, then turn both into pipeline." },
];

export type ServiceVisualKey = "agentic" | "voice" | "whatsapp" | "leads" | "web" | "mobile" | "crm" | "seo";
export type ServiceIconKey = "bot" | "phone" | "chat" | "target" | "web" | "mobile" | "crm" | "seo";

export type Service = {
  slug: string;
  name: string;
  short: string;
  group: ServiceGroupKey;
  icon: ServiceIconKey;
  visual: ServiceVisualKey;
  // Page rhythm: hero tone and the layout of the capabilities section differ from page to page
  tone: "dark" | "light";
  layout: "grid" | "bento" | "rows";
  title: [string, string];
  intro: string;
  highlights: { label: string; text: string }[];
  capabilities: { title: string; body: string }[];
  useCases: { industry: string; title: string; body: string }[];
  process: { title: string; body: string }[];
  deliverables: string[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "agentic-ai",
    name: "Agentic AI",
    short: "AI agents that plan, act and report across your tools.",
    group: "ai",
    icon: "bot",
    visual: "agentic",
    tone: "light",
    layout: "bento",
    title: ["AI agents that", "do the real work."],
    intro: "We design and build AI agents that read your inboxes, documents and systems, plan the next step, take action through your tools and hand anything sensitive to a person for sign-off.",
    highlights: [
      { label: "Acts, not just answers", text: "Agents update records, send messages and trigger workflows through real integrations." },
      { label: "Human sign-off", text: "Approval steps wherever money, data or reputation is at stake." },
      { label: "Fully auditable", text: "Every decision and action is logged with the reasoning behind it." },
    ],
    capabilities: [
      { title: "Multi-step workflow agents", body: "Agents that break a goal into steps, call the right tools in order and recover when a step fails." },
      { title: "Document and inbox agents", body: "Read emails, PDFs and forms, extract what matters and file it in the right system." },
      { title: "Tool and API integration", body: "Secure connections to your CRM, helpdesk, ERP, spreadsheets and internal APIs." },
      { title: "Knowledge retrieval (RAG)", body: "Answers grounded in your own policies, products and records, with sources attached." },
      { title: "Guardrails and approvals", body: "Permission scopes, spending limits and review queues so agents stay inside clear lines." },
      { title: "Evaluation and monitoring", body: "Test suites before launch and live dashboards after it, so quality is measured, not assumed." },
    ],
    useCases: [
      { industry: "financial-services", title: "Client onboarding agent", body: "Collects documents, checks them against your rules and prepares the file for a compliance officer to approve." },
      { industry: "logistics", title: "Operations inbox agent", body: "Reads delivery queries and supplier emails, updates the system and drafts replies for the team." },
      { industry: "life-sciences", title: "Research assistant", body: "Searches papers and internal reports and summarises findings with a link to every source." },
    ],
    process: [
      { title: "Map the work", body: "We sit with the team and map the task, the systems involved and where a person must decide." },
      { title: "Prototype the agent", body: "A working agent on real (anonymised) examples within weeks, measured against agreed tests." },
      { title: "Integrate and guard", body: "Connect the tools, add permissions, approvals and logging, then run a supervised pilot." },
      { title: "Scale and improve", body: "Roll out to more volume, watch the metrics and keep tuning as your processes change." },
    ],
    deliverables: ["Agent design and decision map", "Production agent with integrations", "Approval and audit trail", "Evaluation test suite", "Monitoring dashboard and runbook"],
    stack: ["Claude", "Google Gemini", "LangChain", "Python", "FastAPI", "TypeScript", "PostgreSQL", "Docker", "Google Cloud"],
    faqs: [
      { q: "How is an AI agent different from a chatbot?", a: "A chatbot answers questions. An agent works towards a goal: it reads, decides and takes actions in your systems, within the limits and approvals you set." },
      { q: "Will an agent act without anyone checking?", a: "Only where you decide it should. We add approval steps for anything that moves money, changes important data or speaks for your brand in a new way." },
      { q: "Which AI models do you use?", a: "We choose per task and can switch later. We regularly work with models from OpenAI and Anthropic, and with open-source models where data must stay in your environment." },
    ],
  },
  {
    slug: "ai-voice-agents",
    name: "AI Voice Agents",
    short: "Phone agents that answer, book and follow up 24/7.",
    group: "ai",
    icon: "phone",
    visual: "voice",
    tone: "light",
    layout: "grid",
    title: ["Every call", "answered, 24/7."],
    intro: "Natural-sounding voice agents that pick up inbound calls, make outbound ones, book appointments in your calendar and pass complex calls to your team with a written summary.",
    highlights: [
      { label: "Always on", text: "Covers evenings, weekends and busy periods without extra headcount." },
      { label: "Books in your systems", text: "Reads and writes to your calendar, booking or practice software." },
      { label: "Warm handover", text: "Transfers to a person with the caller's details and a summary." },
    ],
    capabilities: [
      { title: "Inbound reception", body: "Greets callers, answers common questions and routes the rest to the right person." },
      { title: "Appointment booking", body: "Checks live availability, books, moves and cancels, then confirms by text." },
      { title: "Outbound calls", body: "Reminders, follow-ups, surveys and lead qualification at the volume you need." },
      { title: "Multilingual conversations", body: "Speaks and understands several languages, switching to match the caller." },
      { title: "Call summaries and CRM updates", body: "Every call transcribed, summarised and written to your CRM automatically." },
      { title: "Telephony integration", body: "Works with your existing numbers through providers such as Twilio and SIP trunks." },
    ],
    useCases: [
      { industry: "healthcare", title: "Patient booking line", body: "Books and moves appointments and sends clinical questions straight to staff." },
      { industry: "automotive", title: "Service desk calls", body: "Books MOTs and services and answers 'is my car ready' around the clock." },
      { industry: "real-estate", title: "Viewing requests", body: "Answers listing enquiries, qualifies callers and books viewings into the diary." },
    ],
    process: [
      { title: "Script the calls", body: "We study real call types and write the flows, tone and escalation rules with your team." },
      { title: "Build the voice", body: "Choose the voice and language, connect your calendar and systems, and test on sample calls." },
      { title: "Shadow and pilot", body: "Run alongside your team on a share of calls, review every transcript and refine." },
      { title: "Go live", body: "Take over the agreed call types, with weekly reviews of transcripts and outcomes." },
    ],
    deliverables: ["Call flow design and scripts", "Configured voice agent and phone number", "Calendar and CRM integration", "Transcripts and call summaries", "Escalation and handover rules"],
    stack: ["Vonage", "ElevenLabs", "Deepgram", "LiveKit", "Node.js", "Python", "Google Calendar", "Gmail", "WhatsApp"],
    faqs: [
      { q: "Will callers know they are speaking to AI?", a: "We recommend the agent says so at the start of the call. It sounds natural, but being open about it builds trust and is required in some markets." },
      { q: "Can it use our existing phone number?", a: "Yes. We connect through your telephony provider, such as Vonage or Twilio, so callers ring the number they already know." },
      { q: "What happens when the agent cannot help?", a: "It transfers the call to a person, or takes a message, and passes on a summary so the caller never has to repeat themselves." },
    ],
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    short: "Bookings, orders and support on the official Business API.",
    group: "ai",
    icon: "chat",
    visual: "whatsapp",
    tone: "light",
    layout: "rows",
    title: ["Serve customers", "where they chat."],
    intro: "WhatsApp assistants built on the official WhatsApp Business Platform that take bookings, handle orders, answer support questions and send updates, connected to the systems you already run.",
    highlights: [
      { label: "Official API", text: "Built on Meta's WhatsApp Business Platform, so your number stays compliant." },
      { label: "Connected", text: "Reads and writes to your booking, order and CRM systems." },
      { label: "Team inbox", text: "Your staff can step into any conversation at any time." },
    ],
    capabilities: [
      { title: "Bookings and reservations", body: "Customers pick a time in the chat, the booking lands in your system and reminders follow." },
      { title: "Orders and payments", body: "Browse, order and pay through secure payment links, with status updates sent automatically." },
      { title: "Customer support", body: "Answers common questions from your knowledge base and hands the rest to an agent." },
      { title: "Notifications and reminders", body: "Approved message templates for confirmations, delivery updates and appointment reminders." },
      { title: "Shared team inbox", body: "One inbox for the team with assignment, notes and full conversation history." },
      { title: "Opt-in broadcasts", body: "Campaigns to customers who have opted in, with segmentation and delivery reports." },
    ],
    useCases: [
      { industry: "restaurants", title: "Table bookings and orders", body: "Reservations, takeaway orders and review requests handled in one chat." },
      { industry: "hotels", title: "Guest concierge", body: "Requests, late check-out and upgrades routed to the right department." },
      { industry: "retail-ecommerce", title: "Order tracking and returns", body: "Where-is-my-order answers and returns started without a phone call." },
    ],
    process: [
      { title: "Set up the account", body: "We register your WhatsApp Business account, verify the number and get templates approved." },
      { title: "Design the flows", body: "Map the conversations customers actually have and write them in your brand voice." },
      { title: "Connect your systems", body: "Link bookings, orders, payments and CRM so the assistant can act, not just reply." },
      { title: "Launch and tune", body: "Go live, watch the conversations and improve the flows every week." },
    ],
    deliverables: ["WhatsApp Business Platform setup", "Conversation flows and templates", "System and payment integrations", "Team inbox with handover", "Reporting dashboard"],
    stack: ["WhatsApp", "Meta", "Node.js", "NestJS", "PostgreSQL", "Redis", "Stripe", "Razorpay", "Docker"],
    faqs: [
      { q: "Do we need a new phone number?", a: "Not necessarily. An existing number can often be moved to the Business Platform; we will check what suits you during setup." },
      { q: "Can we send marketing messages?", a: "Yes, to customers who have opted in, using templates approved by Meta. We set up opt-in capture and unsubscribe handling." },
      { q: "Are there messaging costs?", a: "Meta charges per conversation, depending on the market and message type. We give you an estimate based on your expected volume before you commit." },
    ],
  },
  {
    slug: "ai-lead-generation",
    name: "AI Lead Generation",
    short: "Find, enrich and qualify prospects, then follow up.",
    group: "growth",
    icon: "target",
    visual: "leads",
    tone: "light",
    layout: "bento",
    title: ["A pipeline that", "fills itself."],
    intro: "AI-assisted prospecting that finds the companies and people who match your ideal customer, enriches and scores them, and runs personalised follow-up so your sales team spends time on conversations, not lists.",
    highlights: [
      { label: "Ideal-customer fit", text: "Prospects scored against the profile of the customers you want more of." },
      { label: "Personal at scale", text: "Messages written for each prospect from real, relevant signals." },
      { label: "Sales-ready handover", text: "Qualified leads arrive in your CRM with context, not just an email address." },
    ],
    capabilities: [
      { title: "Ideal customer profiling", body: "We turn your best customers into a clear, testable profile for targeting." },
      { title: "Prospect discovery", body: "Find companies and decision-makers that match, from compliant data sources." },
      { title: "Enrichment and scoring", body: "Firmographics, signals and fit scores added to every record." },
      { title: "Personalised outreach", body: "Email and LinkedIn sequences written per prospect and reviewed before sending." },
      { title: "Reply handling", body: "Replies sorted by intent, with meetings booked straight into your calendar." },
      { title: "CRM sync and reporting", body: "Everything lands in your CRM, with reporting on what converts." },
    ],
    useCases: [
      { industry: "professional-services", title: "New-client pipeline", body: "Targeted outreach to firms that fit, with meetings booked for partners." },
      { industry: "manufacturing", title: "Distributor discovery", body: "Find and qualify distributors and buyers in new regions." },
      { industry: "education", title: "Employer partnerships", body: "Reach employers who fund training and apprenticeships in your sectors." },
    ],
    process: [
      { title: "Define the target", body: "Workshop your best customers, offer and markets into a scored ideal-customer profile." },
      { title: "Build the engine", body: "Data sources, enrichment, scoring and outreach sequences, connected to your CRM." },
      { title: "Test and learn", body: "Small, controlled campaigns to test segments and messages before scaling." },
      { title: "Scale what works", body: "Increase volume on the segments that convert and keep refining." },
    ],
    deliverables: ["Ideal customer profile and scoring model", "Enriched prospect database", "Outreach sequences and templates", "Reply triage and meeting booking", "CRM integration and reporting"],
    stack: ["HubSpot", "Zapier", "n8n", "Claude", "Google Gemini", "Python", "Gmail", "Brevo", "PostgreSQL"],
    faqs: [
      { q: "Is automated outreach compliant?", a: "We design campaigns around the data-protection and marketing rules of the markets you target, use compliant data sources and include clear opt-outs." },
      { q: "Will messages sound automated?", a: "No. Each message is written from real signals about the prospect, and you approve the templates and tone before anything goes out." },
      { q: "Do we need a CRM first?", a: "It helps. If you do not have one, we can set one up as part of the project." },
    ],
  },
  {
    slug: "web-applications",
    name: "Web Applications",
    short: "Portals, dashboards and SaaS platforms built to scale.",
    group: "software",
    icon: "web",
    visual: "web",
    tone: "light",
    layout: "grid",
    title: ["Web applications", "built to scale."],
    intro: "Customer portals, internal tools, dashboards and SaaS products, designed around your users and engineered to be fast, secure and easy to change as you grow.",
    highlights: [
      { label: "Product thinking", text: "Discovery, UX and engineering in one place." },
      { label: "Built to scale", text: "Modern, typed codebases with automated tests and releases." },
      { label: "Yours to own", text: "Your code in your repositories from the first commit." },
    ],
    capabilities: [
      { title: "SaaS platforms", body: "Multi-tenant products with accounts, roles, billing and admin built in." },
      { title: "Customer portals", body: "Self-service portals for bookings, orders, documents and account management." },
      { title: "Internal tools and dashboards", body: "Replace spreadsheets with tools shaped to how your team actually works." },
      { title: "APIs and integrations", body: "Clean APIs and connections to payments, CRMs, ERPs and third-party services." },
      { title: "Performance and SEO-ready builds", body: "Server-rendered pages that load fast and are easy for search engines to read." },
      { title: "Security by design", body: "Authentication, role-based access, audit logs and secure data handling from day one." },
    ],
    useCases: [
      { industry: "education", title: "Learning and exam platforms", body: "Course delivery, online assessment and certification, built and run by our team." },
      { industry: "financial-services", title: "Client portals", body: "Secure document exchange, onboarding and account views for clients." },
      { industry: "construction", title: "Project and site tools", body: "Site reports, tenders and project tracking in one place." },
    ],
    process: [
      { title: "Discover", body: "Users, goals and constraints mapped into a clear scope with a fixed proposal." },
      { title: "Design", body: "Wireframes and interface design tested with real users before we build." },
      { title: "Build", body: "Working software every week, with automated tests and review on every change." },
      { title: "Launch and run", body: "Production launch, monitoring and ongoing improvement." },
    ],
    deliverables: ["UX research and interface design", "Production web application", "Admin and reporting tools", "Automated tests and CI/CD", "Hosting, monitoring and handover docs"],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Vercel", "Docker"],
    faqs: [
      { q: "How long does a web application take?", a: "A focused first version usually takes a few weeks to a few months, depending on scope. You see working software every week." },
      { q: "Can you take over an existing application?", a: "Yes. We start with a code and security review, then agree a plan to stabilise, improve or rebuild." },
      { q: "Where will it be hosted?", a: "Wherever suits you: your own cloud account on AWS, Azure or Google Cloud, or a managed platform. You keep full access." },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    short: "iOS and Android apps from one shared codebase.",
    group: "software",
    icon: "mobile",
    visual: "mobile",
    tone: "light",
    layout: "rows",
    title: ["Mobile apps", "people keep using."],
    intro: "iOS and Android apps for customers, field teams and partners, built from one shared codebase, connected to your systems and published to the App Store and Google Play.",
    highlights: [
      { label: "One codebase", text: "iOS and Android from a single, shared codebase." },
      { label: "Native feel", text: "Smooth interfaces, offline support and push notifications." },
      { label: "Store-ready", text: "We handle App Store and Google Play submission and updates." },
    ],
    capabilities: [
      { title: "Cross-platform apps", body: "Flutter and React Native apps that look and feel right on both platforms." },
      { title: "Customer apps", body: "Ordering, booking, loyalty and account apps that bring customers back." },
      { title: "Field and staff apps", body: "Inspections, deliveries and job sheets that work offline on site." },
      { title: "Payments and subscriptions", body: "In-app payments, subscriptions and secure checkout." },
      { title: "Push notifications and analytics", body: "Timely notifications and clear analytics on how the app is used." },
      { title: "App store publishing", body: "Store listings, review submissions and release management." },
    ],
    useCases: [
      { industry: "restaurants", title: "Ordering and loyalty app", body: "Order ahead, pay in the app and collect rewards." },
      { industry: "logistics", title: "Driver app", body: "Routes, proof of delivery and live status updates, even with poor signal." },
      { industry: "beauty-wellness", title: "Booking app", body: "Book, rebook and pay deposits in a few taps." },
    ],
    process: [
      { title: "Shape the app", body: "Core journeys, features and platforms agreed in a short discovery." },
      { title: "Design the experience", body: "Clickable prototypes tested on real phones before development." },
      { title: "Build and test", body: "Weekly builds on your phone, with automated and device testing." },
      { title: "Publish and grow", body: "Store submission, launch, analytics and regular updates." },
    ],
    deliverables: ["App design and prototype", "iOS and Android apps", "Backend and admin panel", "Store listings and publishing", "Analytics and crash reporting"],
    stack: ["Flutter", "React Native", "Expo", "TypeScript", "Kotlin", "Swift", "Firebase", "App Store", "Google Play"],
    faqs: [
      { q: "Native or cross-platform?", a: "For most apps, a cross-platform framework gives a native feel at a lower cost. Where an app needs deep device features, we will recommend native code for those parts." },
      { q: "Do you build the backend too?", a: "Yes. We build the APIs, database and admin panel the app needs, or connect to the systems you already have." },
      { q: "Who owns the app store accounts?", a: "You do. We publish under your developer accounts so the apps and their reviews stay yours." },
    ],
  },
  {
    slug: "crm",
    name: "CRM Development",
    short: "Custom CRM and CRM integrations around your sales process.",
    group: "software",
    icon: "crm",
    visual: "crm",
    tone: "light",
    layout: "bento",
    title: ["A CRM that fits", "the way you sell."],
    intro: "Custom-built CRM systems and tailored setups of platforms like HubSpot and Salesforce, with pipelines, automation and AI built around how your team actually wins and keeps customers.",
    highlights: [
      { label: "Your process", text: "Pipelines, fields and stages that match how you really sell." },
      { label: "Automated", text: "Follow-ups, reminders and data entry handled for the team." },
      { label: "Connected", text: "Email, calendar, WhatsApp, phone and accounting in one view." },
    ],
    capabilities: [
      { title: "Custom CRM builds", body: "A CRM built from scratch when off-the-shelf tools do not fit your process." },
      { title: "HubSpot and Salesforce setup", body: "Configuration, migration and customisation of leading CRM platforms." },
      { title: "Pipeline and deal management", body: "Clear stages, owners and next steps for every opportunity." },
      { title: "Workflow automation", body: "Automatic tasks, reminders, assignments and follow-up messages." },
      { title: "AI assistance", body: "Call and email summaries, next-best actions and lead scoring inside the CRM." },
      { title: "Reporting and forecasting", body: "Dashboards for pipeline, conversion and revenue forecasts." },
    ],
    useCases: [
      { industry: "real-estate", title: "Property CRM", body: "Applicants, viewings, offers and landlords tracked in one place." },
      { industry: "education", title: "Admissions CRM", body: "Enquiries, applications and enrolment followed up automatically." },
      { industry: "professional-services", title: "Client and matter CRM", body: "Intake, conflict checks and client updates connected end to end." },
    ],
    process: [
      { title: "Map the journey", body: "From first enquiry to repeat customer, we map every stage and hand-off." },
      { title: "Choose the platform", body: "Custom build or a configured platform, recommended on cost and fit." },
      { title: "Build and migrate", body: "Set up pipelines and automation and move your existing data across safely." },
      { title: "Train and adopt", body: "Team training, quick guides and support until the CRM is part of the routine." },
    ],
    deliverables: ["Sales process and data model", "Configured or custom-built CRM", "Data migration", "Automations and integrations", "Dashboards and team training"],
    stack: ["HubSpot", "Zoho", "Next.js", "NestJS", "PostgreSQL", "Prisma", "WhatsApp", "Xero", "Gmail"],
    faqs: [
      { q: "Should we build a custom CRM or use HubSpot or Salesforce?", a: "If a platform fits your process, configuring it is usually faster and cheaper. A custom CRM makes sense when your process is unusual or licence costs would be high. We will tell you honestly which fits." },
      { q: "Can you move our data from spreadsheets or another CRM?", a: "Yes. We clean, map and migrate your data and check it with you before switching over." },
      { q: "Will the team actually use it?", a: "We design around their daily work, automate the tedious parts and train everyone, which is what makes adoption stick." },
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    short: "Technical, content and local SEO that brings qualified traffic.",
    group: "growth",
    icon: "seo",
    visual: "seo",
    tone: "light",
    layout: "grid",
    title: ["Be found by buyers", "already searching."],
    intro: "Technical, on-page, content and local SEO, plus optimisation for AI search assistants, run by engineers who can fix the site itself, not just write a report about it.",
    highlights: [
      { label: "Engineering-led", text: "We fix speed, structure and indexing problems in the code." },
      { label: "Search and AI answers", text: "Optimised for search engines and AI assistants that cite sources." },
      { label: "Measured", text: "Clear reporting on rankings, traffic and the enquiries they bring." },
    ],
    capabilities: [
      { title: "Technical SEO audits", body: "Crawling, indexing, site speed, Core Web Vitals and structured data, reviewed and fixed." },
      { title: "On-page optimisation", body: "Titles, headings, internal links and content shaped around real search intent." },
      { title: "Content strategy", body: "Topic research and content plans that answer what your buyers search for." },
      { title: "Local SEO", body: "Google Business Profile, local pages and listings for every location you serve." },
      { title: "AI search optimisation", body: "Clear, well-structured content that AI assistants can understand and cite." },
      { title: "Analytics and reporting", body: "Search Console and analytics set up properly, with monthly reports." },
    ],
    useCases: [
      { industry: "professional-services", title: "Service and location pages", body: "Pages for every service and city you serve, built to rank and convert." },
      { industry: "retail-ecommerce", title: "Product and category SEO", body: "Category structure, product data and speed improvements for online stores." },
      { industry: "travel-tourism", title: "Destination content", body: "Guides and itineraries that capture travellers early in their search." },
    ],
    process: [
      { title: "Audit", body: "A full technical, content and competitor audit with a prioritised list of fixes." },
      { title: "Fix the foundations", body: "Speed, indexing, structure and schema fixed directly in your site." },
      { title: "Create and optimise", body: "Content and pages built around the searches that matter most to you." },
      { title: "Measure and grow", body: "Monthly reporting and a rolling plan based on what is working." },
    ],
    deliverables: ["Technical SEO audit", "Keyword and content strategy", "On-page and schema implementation", "Local SEO setup", "Monthly reporting"],
    stack: ["Google Search Console", "Google Analytics", "Google Tag Manager", "Semrush", "Lighthouse", "Next.js", "WordPress", "Shopify", "Cloudflare"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can help within weeks. Content and authority usually take a few months to build. We report progress monthly so you can see the trend." },
      { q: "Can you guarantee first place on Google?", a: "No one honestly can. We commit to doing the work that consistently earns rankings, and to reporting the results openly." },
      { q: "Do you work on sites you did not build?", a: "Yes. We work on most platforms, including WordPress, Shopify and custom sites." },
    ],
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;

export const servicesByGroup = serviceGroups.map((g) => ({ ...g, items: services.filter((s) => s.group === g.key) }));

// Industry pages tag their use cases with a short service key; this maps each one to its service page.
export const serviceKeyToSlug: Record<ServiceKey, string> = {
  agents: "agentic-ai",
  voice: "ai-voice-agents",
  whatsapp: "whatsapp-automation",
  leads: "ai-lead-generation",
  software: "web-applications",
};
