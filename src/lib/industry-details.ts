// Page copy for each industry page (/industries/[slug]). Read on the server only, so none of
// this text is shipped to the browser as JavaScript. Keep this file pure ASCII.
// The demo conversations are illustrative examples, and the pages label them that way.

import type { ServiceKey } from "./industries";

export type IndustryDetail = {
  audience: string;
  title: [string, string];
  intro: string;
  uses: { title: string; body: string; service: ServiceKey }[];
  flow: { title: string; body: string }[];
  care: string[];
  demo: {
    channel: "WhatsApp" | "Voice call" | "Web chat" | "AI agent";
    lines: { from: "them" | "ai"; text: string }[];
    outcome: string;
  };
};

export const industryDetails: Record<string, IndustryDetail> = {
  healthcare: {
    audience: "hospitals and clinics",
    title: ["Calmer front desks,", "happier patients."],
    intro: "Voice and WhatsApp agents that answer patient calls, book and move appointments and send reminders, so your reception team can focus on the people in front of them. Clinical questions always go to your staff.",
    uses: [
      { service: "voice", title: "A patient line that always answers", body: "A voice agent picks up every call, books, moves or cancels appointments in your system and transfers urgent or clinical calls to your team with a summary." },
      { service: "whatsapp", title: "Reminders that cut no-shows", body: "WhatsApp reminders with one-tap confirm or reschedule, preparation notes and directions, sent at the right time before each visit." },
      { service: "agents", title: "Referral and admin agents", body: "AI agents read referral letters and forms, pull out the key details and prepare entries for staff to check, instead of retyping them." },
      { service: "software", title: "Patient portals and apps", body: "Secure web and mobile apps for booking, pre-visit forms, appointment history and payments, designed around your workflows." },
    ],
    flow: [
      { title: "Patient calls or messages", body: "Day or night, by phone or on WhatsApp." },
      { title: "AI checks the diary", body: "Finds a slot with the right clinician and service." },
      { title: "Booked and confirmed", body: "Written into your system, confirmation sent." },
      { title: "Your team takes over", body: "Anything clinical goes to staff with a full summary." },
    ],
    care: [
      "Built around the data-protection laws where you operate, such as GDPR, and your information-governance rules",
      "No medical advice: clinical questions always reach a person",
      "Every call and message logged for review",
    ],
    demo: {
      channel: "Voice call",
      lines: [
        { from: "them", text: "Hi, I need to move my physio appointment on Thursday." },
        { from: "ai", text: "Of course. I can offer Friday at 10:30 or Monday at 2:15 with the same physiotherapist. Which suits you?" },
        { from: "them", text: "Friday, please." },
      ],
      outcome: "Moved to Friday 10:30, confirmation sent by text",
    },
  },

  "life-sciences": {
    audience: "life-science teams",
    title: ["More time for science,", "less for paperwork."],
    intro: "AI agents that search literature and data, draft and check documents and keep quality records moving, with audit trails and human sign-off on everything that matters.",
    uses: [
      { service: "agents", title: "Research assistant", body: "Searches papers, internal reports and datasets, then summarises findings with a link back to every source." },
      { service: "agents", title: "Document drafting and checks", body: "Drafts protocols, SOPs and reports from your templates and flags gaps or inconsistencies for reviewers." },
      { service: "software", title: "Quality and deviation workflows", body: "Capture deviations, route them for review and keep a complete audit trail, without chasing spreadsheets." },
      { service: "leads", title: "Partner and supplier outreach", body: "Finds and qualifies research partners, suppliers and sites, then follows up with personalised outreach." },
    ],
    flow: [
      { title: "Ask or upload", body: "A question, a dataset or a draft document." },
      { title: "Agent researches", body: "Sources gathered, summary or draft prepared." },
      { title: "Checked and cited", body: "Every statement linked to its source, gaps flagged." },
      { title: "Expert sign-off", body: "Nothing is final until a qualified person approves it." },
    ],
    care: [
      "Audit trail on every AI action",
      "Human approval before anything is final",
      "Built to fit your existing quality and validation processes",
    ],
    demo: {
      channel: "AI agent",
      lines: [
        { from: "them", text: "Summarise what our last three stability reports say about batch 24-117." },
        { from: "ai", text: "All three show results within specification at six months. Report C notes one out-of-trend result at month six. Sources are linked." },
        { from: "them", text: "Draft the summary for QA." },
      ],
      outcome: "Draft ready for QA review, 3 sources cited",
    },
  },

  "beauty-wellness": {
    audience: "salons, spas and studios",
    title: ["A full diary,", "without the phone tag."],
    intro: "WhatsApp and voice agents that take bookings and deposits, fill last-minute gaps and bring regulars back, for salons, spas, gyms and wellness studios.",
    uses: [
      { service: "whatsapp", title: "Bookings on WhatsApp", body: "Clients choose a service, a stylist and a time in one chat, pay a deposit and get reminders automatically." },
      { service: "voice", title: "A phone line that never misses", body: "A voice agent answers while your team is with clients and books straight into your diary." },
      { service: "agents", title: "Gap filling and rebooking", body: "Automatic offers for last-minute openings and friendly nudges when a regular is due back." },
      { service: "software", title: "Memberships and loyalty", body: "Apps and portals for memberships, packages and rewards that keep clients coming back." },
    ],
    flow: [
      { title: "Client messages", body: "Asks for a cut and colour on Saturday." },
      { title: "AI finds the slot", body: "Matches service length, stylist and availability." },
      { title: "Deposit taken", body: "Secure payment link, booking confirmed in seconds." },
      { title: "Remind and rebook", body: "A reminder the day before, a rebooking nudge after." },
    ],
    care: [
      "Works with your existing booking system",
      "Deposit and no-show rules applied every time",
      "Messages written in your brand voice",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "Hi! Any time for a cut and blow-dry this Saturday?" },
        { from: "ai", text: "Yes! Maya has 11:00 or 14:30 on Saturday. A small deposit secures your slot." },
        { from: "them", text: "11 please" },
      ],
      outcome: "Booked with Maya, Saturday 11:00, deposit paid",
    },
  },

  hotels: {
    audience: "hotels and resorts",
    title: ["Every guest request,", "answered in seconds."],
    intro: "A WhatsApp and voice concierge that answers guests in their own language, handles requests and upgrades and routes every task to the right team, from booking to check-out.",
    uses: [
      { service: "whatsapp", title: "WhatsApp guest concierge", body: "Guests message one number for towels, late check-out, tables or local tips, and every request reaches the right department." },
      { service: "voice", title: "Reservations line, 24/7", body: "A voice agent answers booking calls, checks availability and rates, and takes reservations in many languages." },
      { service: "agents", title: "Upsells that feel like service", body: "Timely offers for upgrades, early check-in, spa and dining, sent when guests are most likely to say yes." },
      { service: "leads", title: "Groups, events and corporate", body: "Finds and follows up wedding, event and corporate enquiries so more revenue books direct." },
    ],
    flow: [
      { title: "Guest asks", body: "On WhatsApp, by phone or by web chat." },
      { title: "AI understands", body: "Answers instantly or creates the request." },
      { title: "Team notified", body: "Housekeeping, front desk or restaurant gets the task." },
      { title: "Guest kept informed", body: "Updates until the request is done." },
    ],
    care: [
      "Connects to your booking and property systems",
      "Replies in each guest's own language",
      "Clear hand-off to staff for anything sensitive",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "Could we get two extra pillows and a late check-out tomorrow?" },
        { from: "ai", text: "Of course. Pillows are on their way to room 412, and late check-out until 1pm is confirmed." },
        { from: "them", text: "Perfect, thank you!" },
      ],
      outcome: "Housekeeping task created, check-out updated",
    },
  },

  "travel-tourism": {
    audience: "travel companies",
    title: ["Turn more enquiries into", "booked trips."],
    intro: "AI agents that answer travel enquiries in seconds, draft quotes and itineraries for your team to approve and keep travellers updated before and during their trip.",
    uses: [
      { service: "voice", title: "Every enquiry answered", body: "Voice and chat agents reply to calls, web forms and messages in seconds, ask the right questions and log every lead." },
      { service: "agents", title: "Quotes and itineraries", body: "Drafts tailored quotes and day-by-day itineraries from your products, ready for your team to check and send." },
      { service: "whatsapp", title: "Traveller updates on WhatsApp", body: "Documents, reminders, pick-up times and changes, delivered where travellers actually read them." },
      { service: "leads", title: "Group and corporate sales", body: "Finds schools, clubs and companies planning group travel, then follows up automatically." },
    ],
    flow: [
      { title: "Enquiry arrives", body: "Call, web form or WhatsApp, at any hour." },
      { title: "AI qualifies", body: "Dates, budget, group size and interests." },
      { title: "Quote drafted", body: "Built from your products, checked by your team." },
      { title: "Trip looked after", body: "Updates and reminders until they are home." },
    ],
    care: [
      "Uses only your products, prices and supplier rules",
      "Your team approves every quote",
      "Multilingual for international travellers",
    ],
    demo: {
      channel: "Web chat",
      lines: [
        { from: "them", text: "We're four adults looking at Lisbon in May, about five nights." },
        { from: "ai", text: "Lovely. Would you prefer the city centre or somewhere by the coast? I can have two options with you within the hour." },
        { from: "them", text: "City centre, please." },
      ],
      outcome: "Lead qualified, quote request sent to the sales team",
    },
  },

  restaurants: {
    audience: "restaurants and cafes",
    title: ["Never miss a booking", "in the middle of service."],
    intro: "Voice and WhatsApp agents that take reservations and orders while your team is busy on the floor, plus simple tools that bring guests back.",
    uses: [
      { service: "voice", title: "Reservations by phone", body: "A voice agent picks up every call during the rush, books tables, notes special requests and answers common questions." },
      { service: "whatsapp", title: "Orders on WhatsApp", body: "Customers order takeaway or collection in a chat, pay securely and get a ready-time update." },
      { service: "agents", title: "Reviews and win-back", body: "Asks happy guests for reviews, catches problems privately and invites regulars back with personal offers." },
      { service: "software", title: "Your own ordering app", body: "Branded ordering, loyalty and table-booking apps that cut your reliance on commission-heavy platforms." },
    ],
    flow: [
      { title: "Phone rings at 7:45pm", body: "Mid-service, it is answered straight away." },
      { title: "Table found", body: "Covers, times and dietary notes checked." },
      { title: "Booked and confirmed", body: "Confirmation and reminder sent by text." },
      { title: "Feedback after", body: "A review request or a private follow-up." },
    ],
    care: [
      "Works with your reservations and till systems",
      "Allergen questions go to your team, never guessed",
      "Handles the busiest hours without hold music",
    ],
    demo: {
      channel: "Voice call",
      lines: [
        { from: "them", text: "Hi, do you have a table for four tonight around eight?" },
        { from: "ai", text: "We do, at 8:15 by the window. Any dietary needs I should pass on to the kitchen?" },
        { from: "them", text: "One vegetarian." },
      ],
      outcome: "Table for 4 at 8:15, note added for the kitchen",
    },
  },

  "food-beverage": {
    audience: "food and drink businesses",
    title: ["From order to delivery,", "without the inbox chaos."],
    intro: "WhatsApp ordering and AI agents for food and drink producers, wholesalers and distributors, so trade orders, stock questions and sales follow-ups stop living in inboxes.",
    uses: [
      { service: "whatsapp", title: "Trade orders on WhatsApp", body: "Customers reorder in a chat, see what is in stock and pick a delivery day, straight into your order system." },
      { service: "agents", title: "Order inbox agent", body: "Reads emailed and PDF orders, checks them against price lists and stock, and creates orders for a quick approval." },
      { service: "leads", title: "New stockists and buyers", body: "Finds shops, cafes and distributors that fit your range, then follows up with samples and offers." },
      { service: "software", title: "Trade portals and traceability", body: "Portals for ordering, batch tracking and product information that buyers can use on their own." },
    ],
    flow: [
      { title: "Order arrives", body: "By WhatsApp, email, PDF or phone." },
      { title: "AI reads and checks", body: "Products, prices, stock and delivery days." },
      { title: "Order created", body: "In your system, ready for approval." },
      { title: "Customer updated", body: "Confirmation, delivery slot and invoice." },
    ],
    care: [
      "Product and allergen details come only from your approved specs",
      "Works with your order and accounting systems",
      "Unusual orders always go to a person",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "Same as last week, plus 2 extra cases of oat milk please." },
        { from: "ai", text: "Done: your usual 14 lines plus 2 cases of oat milk, for delivery Thursday before 10am. Shall I confirm?" },
        { from: "them", text: "Yes" },
      ],
      outcome: "Order 8842 created for Thursday delivery",
    },
  },

  "real-estate": {
    audience: "estate and letting agents",
    title: ["Answer every enquiry", "before the next agent does."],
    intro: "AI agents for estate and letting agents, developers and property managers: instant replies to new leads, viewing bookings, tenant requests and the follow-ups that win instructions.",
    uses: [
      { service: "voice", title: "Instant lead response", body: "Portal and website enquiries answered in seconds by phone or chat, qualified and booked for a viewing." },
      { service: "whatsapp", title: "Viewings on WhatsApp", body: "Book, confirm and reschedule viewings in a chat, with directions and reminders sent automatically." },
      { service: "agents", title: "Tenant and maintenance requests", body: "Tenants report issues with photos; the agent logs them, sorts them by urgency and lines up contractors for approval." },
      { service: "leads", title: "Vendor and landlord prospecting", body: "Finds likely sellers and landlords, then follows up with valuations and market updates." },
    ],
    flow: [
      { title: "Enquiry comes in", body: "Answered in under a minute, day or night." },
      { title: "AI qualifies", body: "Budget, timing, position and must-haves." },
      { title: "Viewing booked", body: "In the right diary, reminders sent." },
      { title: "Follow-up handled", body: "Feedback collected, next steps suggested." },
    ],
    care: [
      "Connects to your CRM and property portals",
      "Property details come only from your listings",
      "Your negotiators stay in charge of every offer",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "Is the two-bed on Elm Road still available? Can I see it this week?" },
        { from: "ai", text: "It is. I can book you in on Wednesday at 6pm or Saturday at 11am with Sam. Which works best?" },
        { from: "them", text: "Saturday" },
      ],
      outcome: "Viewing booked for Saturday 11:00, lead added to CRM",
    },
  },

  construction: {
    audience: "construction teams",
    title: ["Less paperwork,", "more progress on site."],
    intro: "AI agents that handle tenders, site reports and supplier chasing, so project teams spend their time building, not typing.",
    uses: [
      { service: "agents", title: "Tender and bid assistant", body: "Reads tender packs, pulls out requirements and deadlines, and drafts responses from your past bids for review." },
      { service: "whatsapp", title: "Site updates on WhatsApp", body: "Site teams send photos and voice notes; the agent turns them into daily reports and logs every issue." },
      { service: "leads", title: "New project leads", body: "Tracks planning applications and tenders that match your work, then reaches decision-makers with tailored outreach." },
      { service: "software", title: "Site and safety apps", body: "Apps for inductions, permits, snagging and safety checks that keep working where signal is poor." },
    ],
    flow: [
      { title: "Site sends an update", body: "Photos and a voice note from the site manager." },
      { title: "AI writes the report", body: "Progress, issues and delays, in your format." },
      { title: "Issues routed", body: "Snags and questions sent to the right person." },
      { title: "Everyone informed", body: "A client-ready summary every week." },
    ],
    care: [
      "Every report and photo kept for your records",
      "Your templates, your sign-off",
      "Simple for site teams: they just use WhatsApp",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "Level 3 slab poured. Still waiting on steel for level 4. One snag at the stair core." },
        { from: "ai", text: "Logged. Today's report is updated, the steel supplier has been chased for a delivery time and the snag is assigned." },
        { from: "them", text: "Thanks" },
      ],
      outcome: "Daily report filed, supplier chased, snag assigned",
    },
  },

  manufacturing: {
    audience: "manufacturers",
    title: ["Quote faster, answer faster,", "build more."],
    intro: "AI agents that turn RFQs into draft quotes, answer customer questions about orders and put your shop-floor knowledge at everyone's fingertips.",
    uses: [
      { service: "agents", title: "RFQ to quote", body: "Reads RFQs and specifications, pulls out materials and quantities, and drafts a quote for your estimator to check." },
      { service: "whatsapp", title: "Order status on demand", body: "Customers ask where their order is on WhatsApp or by phone and get an instant, accurate answer." },
      { service: "agents", title: "Shop-floor knowledge assistant", body: "Operators ask about machines, procedures and specifications and get answers from your own manuals." },
      { service: "leads", title: "Distributor and OEM leads", body: "Finds companies that need what you make, then runs personalised outreach for your sales team." },
    ],
    flow: [
      { title: "RFQ arrives", body: "Specification, quantities and deadline attached." },
      { title: "AI extracts details", body: "Materials, processes and lead times." },
      { title: "Quote drafted", body: "Using your pricing rules and margins." },
      { title: "Estimator approves", body: "Sent to the customer the same day." },
    ],
    care: [
      "Your pricing rules and margins applied consistently",
      "Answers only from approved documents",
      "Connects to your ERP and order systems",
    ],
    demo: {
      channel: "AI agent",
      lines: [
        { from: "them", text: "New RFQ: 500 units of part A-220, anodised, needed in six weeks." },
        { from: "ai", text: "Draft quote ready. Material, machining and finishing costed at your standard margin, with a five-week lead time." },
        { from: "them", text: "Approve and send." },
      ],
      outcome: "Quote Q-1931 sent, follow-up scheduled",
    },
  },

  logistics: {
    audience: "logistics teams",
    title: ["Every delivery tracked,", "every customer told."],
    intro: "Voice and WhatsApp agents that handle 'where is my delivery?' questions, booking requests and delivery paperwork for hauliers, couriers and warehouses.",
    uses: [
      { service: "voice", title: "Where is my delivery?", body: "Customers call or message and get live status, arrival times and redelivery options without waiting for a person." },
      { service: "whatsapp", title: "Driver updates on WhatsApp", body: "Drivers send photos and delivery notes; the agent updates the job, the customer and the office." },
      { service: "agents", title: "Paperwork agent", body: "Reads proofs of delivery, consignment notes and invoices, matches them to jobs and flags anything missing." },
      { service: "leads", title: "New shipper leads", body: "Finds businesses shipping on your routes and follows up with tailored rates." },
    ],
    flow: [
      { title: "Customer asks", body: "By phone, WhatsApp or web, at any hour." },
      { title: "AI checks the job", body: "Live status from your tracking system." },
      { title: "Instant answer", body: "Arrival time, proof of delivery or a new slot." },
      { title: "Exceptions escalated", body: "Damage and complaints go to your team." },
    ],
    care: [
      "Connects to your transport and warehouse systems",
      "Drivers use WhatsApp, with no new app to learn",
      "Every update time-stamped in case of disputes",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "Where's my pallet? Order ref 55821." },
        { from: "ai", text: "It's on the van and due between 2 and 4pm today. Want a message when the driver is 30 minutes away?" },
        { from: "them", text: "Yes please" },
      ],
      outcome: "Arrival alert set, no call to the office needed",
    },
  },

  "financial-services": {
    audience: "financial firms",
    title: ["Faster onboarding,", "fully on the record."],
    intro: "AI agents for advisers, brokers, lenders and accountancy firms: client onboarding, document collection, routine enquiries and lead follow-up, with every step recorded.",
    uses: [
      { service: "whatsapp", title: "Onboarding and documents", body: "Clients upload ID and documents in a guided chat; the agent checks everything is there and chases what is missing." },
      { service: "voice", title: "Client enquiry line", body: "A voice agent answers routine questions, books adviser calls and records every conversation." },
      { service: "agents", title: "Case preparation agent", body: "Reads statements and forms, fills in fact-finds and prepares files for your advisers to review." },
      { service: "leads", title: "Referrals and new clients", body: "Finds and nurtures prospects with personalised follow-ups that sound like your firm." },
    ],
    flow: [
      { title: "Client starts online", body: "A guided chat instead of a long form." },
      { title: "Documents collected", body: "Checked for completeness and readability." },
      { title: "File prepared", body: "Fact-find drafted, gaps highlighted." },
      { title: "Adviser reviews", body: "Advice always comes from a qualified person." },
    ],
    care: [
      "Scripts and disclosures approved by your compliance team",
      "Every conversation recorded and searchable",
      "The AI never gives regulated advice",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "I've uploaded my payslips. What else do you need?" },
        { from: "ai", text: "Thanks, all three are clear. We just need your latest bank statement to complete your file." },
        { from: "them", text: "Sending it now." },
      ],
      outcome: "File 90% complete, adviser notified",
    },
  },

  education: {
    audience: "schools, colleges and training providers",
    title: ["Support every learner,", "at any hour."],
    intro: "From the team behind TrainifyHUB: admissions agents, learner support assistants and learning platforms for schools, colleges, training providers and EdTech companies.",
    uses: [
      { service: "voice", title: "Admissions and enquiries", body: "Voice and chat agents answer course questions, check entry requirements and book open days or calls." },
      { service: "agents", title: "Learner support assistant", body: "Answers questions about courses, deadlines and policies from your own materials, at any time of day." },
      { service: "whatsapp", title: "Reminders and progress nudges", body: "WhatsApp reminders for classes, deadlines and unfinished modules that keep learners on track." },
      { service: "software", title: "Learning and exam platforms", body: "Learning management, online exams and certificates, built on our proven TrainifyHUB platform." },
    ],
    flow: [
      { title: "Learner asks", body: "About a course, a deadline or a module." },
      { title: "AI answers", body: "From your own materials, with links." },
      { title: "Progress tracked", body: "Nudges sent when learners fall behind." },
      { title: "Staff step in", body: "Pastoral or complex questions go to people." },
    ],
    care: [
      "Answers only from your approved content",
      "Safeguarding concerns always passed to staff",
      "Accessible on any device",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "When is my Level 3 assignment due?" },
        { from: "ai", text: "It's due on Friday at 5pm. You're 80% through module 4. Would you like a reminder on Thursday?" },
        { from: "them", text: "Yes please" },
      ],
      outcome: "Reminder set, progress shared with the tutor",
    },
  },

  "retail-ecommerce": {
    audience: "retailers and online brands",
    title: ["Customer service that sells,", "day and night."],
    intro: "AI agents and WhatsApp commerce for shops and online brands: instant answers on orders and returns, helpful recommendations and campaigns that bring customers back.",
    uses: [
      { service: "agents", title: "Orders and returns support", body: "Answers order, delivery, returns and exchange questions instantly, on chat, WhatsApp or the phone." },
      { service: "whatsapp", title: "Shop on WhatsApp", body: "Customers browse, ask questions, get recommendations and pay without leaving the chat." },
      { service: "leads", title: "Wholesale and stockist leads", body: "Finds retailers and distributors that suit your brand and reaches out with a tailored pitch." },
      { service: "software", title: "Online stores and apps", body: "Fast, beautiful stores, marketplaces and apps with a checkout that converts." },
    ],
    flow: [
      { title: "Customer asks", body: "Sizes, stock, delivery or returns." },
      { title: "AI checks your systems", body: "Orders, stock and policies, in real time." },
      { title: "Problem solved", body: "Return started, size swapped or order tracked." },
      { title: "Helpful follow-up", body: "Relevant suggestions, never spam." },
    ],
    care: [
      "Connects to your store, stock and order systems",
      "Your returns policy applied exactly",
      "Unhappy customers reach a person fast",
    ],
    demo: {
      channel: "WhatsApp",
      lines: [
        { from: "them", text: "The trainers are a bit small. Can I swap them for a size 9?" },
        { from: "ai", text: "Yes, size 9 is in stock. I've sent you a returns label and reserved the new pair." },
        { from: "them", text: "Amazing, thanks!" },
      ],
      outcome: "Exchange created, returns label sent",
    },
  },

  "professional-services": {
    audience: "law firms, accountants and consultancies",
    title: ["More billable hours,", "less admin."],
    intro: "AI agents for law firms, accountants and consultancies: client intake, document review and drafting, and the progress updates clients keep asking for.",
    uses: [
      { service: "voice", title: "Client intake, 24/7", body: "Enquiries answered and qualified at any hour, key details captured and consultations booked." },
      { service: "agents", title: "Document review and drafting", body: "Summarises documents, pulls out key terms and drafts first versions from your precedents for review." },
      { service: "whatsapp", title: "Matter updates on WhatsApp", body: "Clients get progress updates and document requests by message, without chasing you by phone." },
      { service: "leads", title: "Referrers and new clients", body: "Finds and nurtures referrers and prospective clients in your specialist areas." },
    ],
    flow: [
      { title: "New enquiry", body: "By phone, web form or chat." },
      { title: "AI qualifies", body: "Matter type, urgency and the parties involved." },
      { title: "Consultation booked", body: "With the right person, documents requested." },
      { title: "File opened", body: "Summary and documents ready for your team." },
    ],
    care: [
      "Confidential by design, with strict access controls",
      "Qualified professionals review all advice",
      "Full audit trail on every document",
    ],
    demo: {
      channel: "Voice call",
      lines: [
        { from: "them", text: "I need help with renewing a commercial lease." },
        { from: "ai", text: "I can arrange that. Is the lease in your name or your company's, and when does it end?" },
        { from: "them", text: "My company's. It ends in March." },
      ],
      outcome: "Consultation booked with the property team, intake summary sent",
    },
  },

  automotive: {
    audience: "dealers and garages",
    title: ["A full workshop,", "a busy showroom."],
    intro: "Voice and WhatsApp agents for dealerships, garages and rental firms: service bookings, sales enquiries, test drives and the follow-ups that close deals.",
    uses: [
      { service: "voice", title: "Service and MOT bookings", body: "A voice agent books services and MOTs, sends reminders and helps fill gaps in the workshop diary." },
      { service: "whatsapp", title: "Sales enquiries on WhatsApp", body: "Answers questions about stock, features and part-exchange, then books test drives." },
      { service: "agents", title: "Lead follow-up agent", body: "Follows up every enquiry quickly and consistently until it books or buys." },
      { service: "leads", title: "Fleet and business leads", body: "Finds businesses with fleets that suit your range and starts the conversation." },
    ],
    flow: [
      { title: "Customer calls", body: "To book a service or ask about a car." },
      { title: "AI checks availability", body: "Workshop slots, stock and courtesy cars." },
      { title: "Booked", body: "Confirmation and reminders sent." },
      { title: "Follow-up", body: "Reviews, service plans and the next visit." },
    ],
    care: [
      "Works with your dealer and workshop systems",
      "Finance questions always go to qualified staff",
      "Reminders that bring customers back on time",
    ],
    demo: {
      channel: "Voice call",
      lines: [
        { from: "them", text: "My car is due its MOT. Can I book it in next week?" },
        { from: "ai", text: "Yes. Tuesday at 8am or Thursday at 1pm are free. Would you like a courtesy car?" },
        { from: "them", text: "Tuesday, no car needed." },
      ],
      outcome: "MOT booked for Tuesday 08:00, reminder set",
    },
  },
};
