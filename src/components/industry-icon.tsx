import {
  Bot, Car, Code2, Factory, FlaskConical, Flower2, GraduationCap, HardHat, Hospital, Hotel, House,
  Landmark, MessageCircle, PhoneCall, Plane, Scale, Store, Target, Truck, UtensilsCrossed, Wheat,
  type LucideIcon,
} from "lucide-react";
import type { IndustryIconKey, ServiceKey } from "@/lib/industries";

export const industryIcons: Record<IndustryIconKey, LucideIcon> = {
  hospital: Hospital, flask: FlaskConical, flower: Flower2, hotel: Hotel, plane: Plane, utensils: UtensilsCrossed,
  wheat: Wheat, house: House, hardhat: HardHat, factory: Factory, truck: Truck, landmark: Landmark,
  graduation: GraduationCap, store: Store, scale: Scale, car: Car,
};

export const serviceIcons: Record<ServiceKey, LucideIcon> = {
  agents: Bot, voice: PhoneCall, whatsapp: MessageCircle, leads: Target, software: Code2,
};
