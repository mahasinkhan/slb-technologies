import { site } from "./content";

// Contact details shown in the top bar, the phone menu, the footer and the contact section.
// The update script fills in the phone number when you run it; you can also edit it here.
//   phone:    as you want it displayed, with the country code, e.g. "+44 20 7946 0000". Empty hides it.
//   whatsapp: true adds a "WhatsApp us" button that opens a chat with the same number.
export const contact = {
  email: site.email,
  phone: "+44 7405 005823",
  whatsapp: true,
};

// "+44 (0)20 7946 0000" -> "+442079460000". Numbers written the UK way (starting with 0) get +44.
export function intlPhone(raw: string) {
  const d = raw.replace(/\(0\)/g, "").replace(/[^\d+]/g, "");
  if (!d) return "";
  if (d.startsWith("+")) return "+" + d.slice(1).replace(/\D/g, "");
  if (d.startsWith("00")) return "+" + d.slice(2);
  if (d.startsWith("0")) return "+44" + d.slice(1);
  return "+" + d;
}

export const phoneHref = contact.phone ? `tel:${intlPhone(contact.phone)}` : "";
export const whatsappHref = contact.phone && contact.whatsapp ? `https://wa.me/${intlPhone(contact.phone).slice(1)}` : "";
