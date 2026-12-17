import {
  AppWindow, Bot, Contact, Search, Smartphone, Car, Code2, Factory, FlaskConical, Flower2, GraduationCap, HardHat, Hospital, Hotel, House,
  Landmark, MessageCircle, PhoneCall, Plane, Scale, Store, Target, Truck, UtensilsCrossed, Wheat,
  type LucideIcon,
} from "lucide-react";
import type { IndustryIconKey, ServiceKey } from "@/lib/industries";
import type { ServiceIconKey } from "@/lib/services";

export const industryIcons: Record<IndustryIconKey, LucideIcon> = {
  hospital: Hospital, flask: FlaskConical, flower: Flower2, hotel: Hotel, plane: Plane, utensils: UtensilsCrossed,
  wheat: Wheat, house: House, hardhat: HardHat, factory: Factory, truck: Truck, landmark: Landmark,
  graduation: GraduationCap, store: Store, scale: Scale, car: Car,
};

export const serviceIcons: Record<ServiceKey, LucideIcon> = {
  agents: Bot, voice: PhoneCall, whatsapp: MessageCircle, leads: Target, software: Code2,
};

// Icons for the service pages (/services/[slug])
export const servicePageIcons: Record<ServiceIconKey, LucideIcon> = {
  bot: Bot, phone: PhoneCall, chat: MessageCircle, target: Target, web: AppWindow, mobile: Smartphone, crm: Contact, seo: Search,
};
