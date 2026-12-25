import { business } from "@/config/business";

export const links = {
  call: `tel:${business.phone.e164}`,
  whatsapp: (message?: string) => {
    if (!message) return business.phone.whatsappBaseUrl;
    return `${business.phone.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
  },
  directions: business.maps.directionsUrl,
  mapEmbed: business.maps.embedUrl,
} as const;
