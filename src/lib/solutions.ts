// Solutions: one page per stage of a business, each written as problems and how we solve them.
// `services` are service page slugs from src/lib/services.ts.

export type SolutionIcon = "rocket" | "trending" | "building";
export type SolutionArt = "streaks" | "tide" | "aurora";

export type Solution = {
  slug: string;
  name: string;
  short: string;
  icon: SolutionIcon;
  art: SolutionArt;
  title: [string, string];
  intro: string;
  problems: { problem: string; pain: string; solution: string; after: string }[];
  outcomes: string[];
  services: string[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "startups",
    name: "Startups",
    short: "Launch your web or mobile product.",
    icon: "rocket",
    art: "streaks",
    title: ["From idea to launch,", "without the guesswork."],
    intro:
      "You have an idea, a deadline and a budget. We turn that into a working web or mobile product, use AI only where it earns its place, and hand you the code from day one.",
    problems: [
      {
        problem: "An idea, but no technical team",
        pain: "Hiring a full team before you know the product works is slow and expensive.",
        solution: "A ready team that scopes, designs and builds the first version with you, so you can test the idea with real users quickly.",
        after: "A product in front of real users",
      },
      {
        problem: "Scope that keeps growing",
        pain: "Every week adds another feature and the launch date drifts.",
        solution: "A fixed-scope first version agreed up front, working software every week and a clear list of what comes next.",
        after: "A fixed scope and a launch date",
      },
      {
        problem: "Two apps, two budgets",
        pain: "Separate iOS, Android and web builds double the cost and the bugs.",
        solution: "Web and mobile from one shared codebase, published to the App Store and Google Play.",
        after: "Web and mobile from one codebase",
      },
      {
        problem: "Locked in to whoever built it",
        pain: "Code, accounts and data sit with the agency, not with you.",
        solution: "Your repositories, cloud accounts and data from the first commit, documented so your own team can take over.",
        after: "Code and data you own",
      },
    ],
    outcomes: ["A launched product with real users", "A codebase a future team can pick up", "A clear plan for version two"],
    services: ["web-applications", "mobile-apps", "agentic-ai"],
    steps: [
      { title: "Scope", body: "A short workshop to agree the first version, the price and the timeline." },
      { title: "Design", body: "Clickable screens you can test with users before any code is written." },
      { title: "Build", body: "Working software every week, so you can see progress and steer." },
      { title: "Launch", body: "Live on the web and the app stores, with analytics and support in place." },
    ],
    faqs: [
      { q: "How quickly can we launch?", a: "It depends on the scope. After the discovery call you get a fixed scope, a timeline and a price before anything starts." },
      { q: "Do we need AI in our product?", a: "Only if it solves a real problem for your users. We will tell you honestly when a simpler feature does the job better." },
      { q: "Can our own developers take over later?", a: "Yes. The code lives in your repositories from day one, with documentation, so your team can continue whenever you are ready." },
    ],
  },
  {
    slug: "growing-businesses",
    name: "Growing businesses",
    short: "Automate and scale operations.",
    icon: "trending",
    art: "tide",
    title: ["Grow your business,", "not your admin."],
    intro:
      "When enquiries, orders and follow-ups outgrow spreadsheets and inboxes, things get missed. We connect a CRM, WhatsApp, voice agents and lead generation to the tools you already use, so the work keeps up with the growth.",
    problems: [
      {
        problem: "Leads slip through the cracks",
        pain: "Enquiries arrive by phone, email, WhatsApp and web forms, and nobody owns the follow-up.",
        solution: "One CRM that captures every enquiry, assigns it to the right person and follows up automatically until someone replies.",
        after: "Every enquiry captured and followed up",
      },
      {
        problem: "Staff stuck on repetitive messages",
        pain: "Booking confirmations, reminders and order updates take hours every day.",
        solution: "WhatsApp and voice agents that answer, book and update customers day and night, and hand anything unusual to your team.",
        after: "Routine messages handled automatically",
      },
      {
        problem: "Spreadsheets as the system",
        pain: "Numbers live in five different files and nobody fully trusts them.",
        solution: "A CRM and dashboard built around how you actually sell and deliver, with the data in one place.",
        after: "One trusted view of the business",
      },
      {
        problem: "Not enough of the right leads",
        pain: "Marketing brings traffic, but not the customers you want.",
        solution: "AI-assisted lead generation and SEO that find, qualify and route the right prospects straight to your sales team.",
        after: "More qualified leads in the pipeline",
      },
    ],
    outcomes: ["Faster replies to every customer", "Hours of admin handed to automation", "A sales pipeline you can see and trust"],
    services: ["crm", "whatsapp-automation", "ai-voice-agents", "ai-lead-generation", "seo"],
    steps: [
      { title: "Map", body: "We walk through how enquiries, orders and follow-ups move today, and where they get stuck." },
      { title: "Prioritise", body: "We pick the changes that save the most time first, with a fixed scope and price." },
      { title: "Connect", body: "CRM, WhatsApp, voice and your existing tools wired together and tested with your team." },
      { title: "Improve", body: "We watch the results, tune the automations and add the next step when you are ready." },
    ],
    faqs: [
      { q: "Do we have to replace the tools we already use?", a: "No. We connect to what you already have where we can, and only replace a tool when it is holding you back." },
      { q: "Will customers know they are talking to an AI agent?", a: "Yes. Agents say so clearly, and anything they cannot handle goes to a person on your team with the full conversation." },
      { q: "How long before we see a difference?", a: "Most teams see routine messages and follow-ups handled within the first release, because we start with the biggest time savers." },
    ],
  },
  {
    slug: "enterprises",
    name: "Enterprises",
    short: "Add AI to the systems you run, safely.",
    icon: "building",
    art: "aurora",
    title: ["Add AI to the systems", "you already run, safely."],
    intro:
      "Large teams do not need another pilot that never ships. We add AI agents and automation to your existing systems with approvals, audit trails and security built in, so they pass review and reach production.",
    problems: [
      {
        problem: "Pilots that never reach production",
        pain: "Proofs of concept impress in a demo, then stall at security and compliance review.",
        solution: "Agents designed for your review process from day one, with evaluation, guardrails and sign-off steps built in.",
        after: "AI that passes review and ships",
      },
      {
        problem: "Systems that will not connect",
        pain: "Core data sits in ERPs, CRMs and databases that new tools cannot reach.",
        solution: "Integrations and APIs that let agents read from and write to the systems you already run, without replacing them.",
        after: "Agents working inside your stack",
      },
      {
        problem: "AI nobody can explain",
        pain: "When something goes wrong, nobody can say why the model did what it did.",
        solution: "Every decision and action logged with its reasoning, and a person approves anything that moves money, data or reputation.",
        after: "Every action logged and reviewable",
      },
      {
        problem: "Data that cannot leave",
        pain: "Sensitive data must stay inside approved environments and policies.",
        solution: "Deployment in your own cloud, data protection by design and access controls that match your policies.",
        after: "Data kept where it belongs",
      },
    ],
    outcomes: ["AI in production, not stuck in a pilot", "Clear audit trails for every action", "Security and data protection by design"],
    services: ["agentic-ai", "ai-voice-agents", "web-applications", "crm"],
    steps: [
      { title: "Assess", body: "We review the process, the systems involved and the rules it has to follow." },
      { title: "Design", body: "Guardrails, approval steps and evaluation agreed with your security and compliance teams." },
      { title: "Integrate", body: "Agents connected to your systems and tested against real, anonymised cases." },
      { title: "Operate", body: "Monitoring, reporting and continuous improvement once the agents are live." },
    ],
    faqs: [
      { q: "Can you work within our security and procurement process?", a: "Yes. We expect it, and we design the work so that your security, legal and compliance reviews have what they need." },
      { q: "Where is our data processed?", a: "Wherever your policies require. We can deploy in your own cloud account and keep data inside approved regions." },
      { q: "Which AI models do you use?", a: "The one that fits the task, your data rules and your budget, and we can switch models later without rebuilding the system." },
    ],
  },
];

export const solutionHref = (slug: string) => `/solutions/${slug}`;
