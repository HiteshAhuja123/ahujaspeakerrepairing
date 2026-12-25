/**
 * Single source of truth for AHUJA SPEAKERS business information.
 * Verified from official owner brief and shop visiting card.
 */
export const business = {
  siteUrl: "https://ahujaspeakerrepairing.vercel.app",
  name: "AHUJA SPEAKERS",
  shortName: "AHUJA",
  descriptor: "SPEAKERS",
  hindiName: "आहूजा",
  establishedYear: 1990,
  owner: "P. D. Ahuja",
  ownBrand: "HM AUDIO",
  phone: {
    raw: "9890812880",
    display: "+91 98908 12880",
    e164: "+919890812880",
    whatsapp: "919890812880",
    whatsappBaseUrl: "https://wa.me/919890812880",
  },
  address: {
    line1: "Maruti Shopping Complex, Basement, Shop No. 15/16A",
    line2: "Near Bharat Talkies, Sapna Gardens Road, Hanuman Mandir",
    city: "Ulhasnagar",
    postalCode: "421003",
    state: "Maharashtra",
    country: "India",
    full: "Maruti Shopping Complex, Basement, Shop No. 15/16A, Near Bharat Talkies, Sapna Gardens Road, Hanuman Mandir, Ulhasnagar – 421003, Maharashtra, India",
  },
  hours: {
    open: "10:00 AM",
    close: "8:00 PM",
    open24: "10:00",
    close24: "20:00",
    closedDay: "Monday",
  },
  nearbyAreas: [
    "Ulhasnagar",
    "Kalyan",
    "Ambernath",
    "Badlapur",
    "Vithalwadi",
    "Shahad",
    "Thane",
  ],
  maps: {
    query:
      "Maruti Shopping Complex, Near Bharat Talkies, Sapna Gardens Road, Hanuman Mandir, Ulhasnagar 421003, Maharashtra, India",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Maruti+Shopping+Complex+Near+Bharat+Talkies+Sapna+Gardens+Road+Hanuman+Mandir+Ulhasnagar+421003+Maharashtra+India",
    embedUrl:
      "https://www.google.com/maps?q=Maruti+Shopping+Complex,+Near+Bharat+Talkies,+Sapna+Gardens+Road,+Ulhasnagar+421003&output=embed",
  },
} as const;
