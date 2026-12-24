/**
 * Business contact details shown across the site.
 * The WhatsApp and phone number are the real ones; email, address, hours and social links are placeholders.
 */

/** WhatsApp number in international format, digits only (no "+", spaces or leading zeros). */
export const WHATSAPP_NUMBER = "8618664896118";

export const SITE = {
  name: "V.I.P",
  fullName: "V.I.P Developments",
  phoneDisplay: "+86 186 6489 6118",
  email: "info@vip-developments.com",
  address: "شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
  hours: "يوميًا من 10 صباحًا حتى 10 مساءً",
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    linkedin: "https://linkedin.com/",
  },
} as const;

export const WHATSAPP_MESSAGES = {
  general: "مرحبًا V.I.P، أرغب في الاستفسار عن العقارات المتاحة في التجمع الخامس.",
  consultation: "مرحبًا V.I.P، أرغب في حجز استشارة عقارية مجانية.",
} as const;

/** Opens a WhatsApp chat with the business, with the message already typed. */
export function whatsappLink(message: string, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
