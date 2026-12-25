import type { Metadata, Viewport } from "next";
import { Sora, Manrope, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { business } from "@/config/business";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Analytics } from "@/components/Analytics";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const title =
  "AHUJA SPEAKERS — Professional DJ Speaker Repair, Reconing & HM AUDIO | Ulhasnagar";
const description =
  "Established in 1990 in Ulhasnagar, Maharashtra. AHUJA SPEAKERS specialises in professional DJ speaker repair and reconing for all sizes, HM AUDIO 10, 12 & 15-inch speakers, diaphragms, crossover networks, drivers and highs.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: {
    url: business.siteUrl,
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: business.name,
    images: [
      {
        url: "/images/shop/storefront.jpg",
        width: 1440,
        height: 1080,
        alt: "AHUJA SPEAKERS shopfront in Ulhasnagar, Maharashtra",
      },
    ],
  },
  keywords: [
    "DJ speaker repair in Ulhasnagar",
    "speaker reconing in Ulhasnagar",
    "professional DJ speaker repair",
    "DJ speaker components",
    "speaker diaphragms",
    "speaker crossover networks",
    "speaker drivers",
    "HM AUDIO speakers",
    "AHUJA SPEAKERS Ulhasnagar",
    "DJ speaker repair Kalyan",
    "DJ speaker repair Ambernath",
    "DJ speaker repair Badlapur",
  ],
};

export const viewport: Viewport = {
  themeColor: "#11161C",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  description,
  url: business.siteUrl,
  telephone: business.phone.e164,
  foundingDate: String(business.establishedYear),
  founder: {
    "@type": "Person",
    name: business.owner,
  },
  image: `${business.siteUrl}/images/shop/storefront.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Maruti Shopping Complex, Basement, Shop No. 15/16A, Near Bharat Talkies, Sapna Gardens Road, Hanuman Mandir",
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: business.nearbyAreas.map((area) => ({
    "@type": "City",
    name: area,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: business.hours.open24,
      closes: business.hours.close24,
    },
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "DJ Speaker Repair (All Sizes)" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Professional Speaker Reconing" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "HM AUDIO 10-inch, 12-inch & 15-inch Speakers" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Speaker Diaphragms" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Crossover Networks" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Speaker Drivers" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "High-Frequency Components (Highs)" } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${notoDevanagari.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
