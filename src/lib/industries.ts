// Industries index: names, links and icons only. This file is small on purpose because the
// header menu ships it to every visitor. The long page copy lives in industry-details.ts,
// which only the server reads. Keep this file pure ASCII.

export type ServiceKey = "agents" | "voice" | "whatsapp" | "leads" | "software";
export type Tone = "mint" | "ocean" | "forest";
export type IndustryIconKey =
  | "hospital" | "flask" | "flower" | "hotel" | "plane" | "utensils" | "wheat" | "house"
  | "hardhat" | "factory" | "truck" | "landmark" | "graduation" | "store" | "scale" | "car";

export const serviceLabels: Record<ServiceKey, string> = {
  agents: "AI Agents",
  voice: "AI Voice Agents",
  whatsapp: "WhatsApp Automation",
  leads: "AI Lead Generation",
  software: "Software & Apps",
};

export const industryGroups = [
  { key: "health", label: "Health & science" },
  { key: "hospitality", label: "Hospitality & travel" },
  { key: "property", label: "Property & industry" },
  { key: "services", label: "Services & commerce" },
] as const;

export type IndustryGroupKey = (typeof industryGroups)[number]["key"];

export type IndustryLink = {
  slug: string;
  name: string;
  short: string;
  group: IndustryGroupKey;
  icon: IndustryIconKey;
  tone: Tone;
};

export const industries: IndustryLink[] = [
  { slug: "healthcare", name: "Hospitals & healthcare", short: "Patient calls, bookings and reminders", group: "health", icon: "hospital", tone: "mint" },
  { slug: "life-sciences", name: "Life sciences", short: "Research, documents and quality workflows", group: "health", icon: "flask", tone: "ocean" },
  { slug: "beauty-wellness", name: "Beauty & wellness", short: "Bookings, deposits and rebooking", group: "health", icon: "flower", tone: "forest" },

  { slug: "hotels", name: "Hotels & resorts", short: "Guest messaging, requests and upsells", group: "hospitality", icon: "hotel", tone: "ocean" },
  { slug: "travel-tourism", name: "Travel & tourism", short: "Enquiries, quotes and traveller updates", group: "hospitality", icon: "plane", tone: "mint" },
  { slug: "restaurants", name: "Restaurants & cafes", short: "Reservations, orders and reviews", group: "hospitality", icon: "utensils", tone: "forest" },
  { slug: "food-beverage", name: "Food & beverage", short: "Trade orders, stockists and sales", group: "hospitality", icon: "wheat", tone: "mint" },

  { slug: "real-estate", name: "Real estate", short: "Lead replies, viewings and tenant care", group: "property", icon: "house", tone: "ocean" },
  { slug: "construction", name: "Construction", short: "Tenders, site reports and new projects", group: "property", icon: "hardhat", tone: "forest" },
  { slug: "manufacturing", name: "Manufacturing", short: "Quotes, order status and know-how", group: "property", icon: "factory", tone: "ocean" },
  { slug: "logistics", name: "Logistics & transport", short: "Delivery updates and paperwork", group: "property", icon: "truck", tone: "mint" },

  { slug: "financial-services", name: "Financial services", short: "Onboarding, enquiries and records", group: "services", icon: "landmark", tone: "forest" },
  { slug: "education", name: "Education & EdTech", short: "Admissions, learner support and platforms", group: "services", icon: "graduation", tone: "mint" },
  { slug: "retail-ecommerce", name: "Retail & e-commerce", short: "Customer service, orders and returns", group: "services", icon: "store", tone: "ocean" },
  { slug: "professional-services", name: "Legal & professional", short: "Client intake, documents and updates", group: "services", icon: "scale", tone: "forest" },
  { slug: "automotive", name: "Automotive", short: "Service bookings, enquiries and follow-up", group: "services", icon: "car", tone: "mint" },
];

export const industryHref = (slug: string) => `/industries/${slug}`;

export const industriesByGroup = industryGroups.map((g) => ({
  ...g,
  items: industries.filter((i) => i.group === g.key),
}));
