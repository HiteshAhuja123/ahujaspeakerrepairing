/**
 * Centralized asset manifest for AHUJA SPEAKERS.
 * All shop & diaphragm photos are verified real assets supplied by the owner.
 * Unsupplied categories use `null` so real photos can be swapped in cleanly later
 * without touching component logic.
 */

export interface ImageAsset {
  src: string;
  alt: {
    en: string;
    hi: string;
    mr: string;
  };
  caption?: {
    en: string;
    hi: string;
    mr: string;
  };
}

export const assets = {
  hero: {
    leftSpeaker: {
      src: "/images/hero/hero-speaker-left.jpg",
      alt: {
        en: "Professional heavy-duty DJ woofer speaker driver angled right",
        hi: "प्रोफेशनल हैवी-ड्यूटी डीजे वूफर स्पीकर ड्राइवर",
        mr: "प्रोफेशनल हेवी-ड्युटी डीजे वूफर स्पीकर ड्रायव्हर",
      },
    },
    rightSpeaker: {
      src: "/images/hero/hero-speaker-right.jpg",
      alt: {
        en: "Professional heavy-duty DJ woofer speaker driver angled left",
        hi: "प्रोफेशनल हैवी-ड्यूटी डीजे वूफर स्पीकर ड्राइवर",
        mr: "प्रोफेशनल हेवी-ड्युटी डीजे वूफर स्पीकर ड्रायव्हर",
      },
    },
  },
  shop: {
    storefront: {
      src: "/images/shop/storefront.jpg",
      alt: {
        en: "AHUJA SPEAKERS shopfront and service counter at Maruti Shopping Complex, Ulhasnagar",
        hi: "मारुति शॉपिंग कॉम्प्लेक्स, उल्हासनगर में AHUJA SPEAKERS की दुकान और सर्विस काउंटर",
        mr: "मारुती शॉपिंग कॉम्प्लेक्स, उल्हासनगर येथील AHUJA SPEAKERS चे दुकान व सर्व्हिस काउंटर",
      },
    },
    visitingCard: {
      src: "/images/brand/visiting-card.jpg",
      alt: {
        en: "Original AHUJA SPEAKERS visiting card showing P. D. Ahuja, address and hours",
        hi: "AHUJA SPEAKERS का मूल विज़िटिंग कार्ड — पी. डी. आहूजा, पता और समय",
        mr: "AHUJA SPEAKERS चे मूळ व्हिजिटिंग कार्ड — पी. डी. आहूजा, पत्ता व वेळ",
      },
    },
  },
  diaphragms: [
    {
      src: "/images/components/diaphragms/diaphragm-titanium-top.jpg",
      alt: {
        en: "High-frequency speaker diaphragm with gold spring terminals, top angle",
        hi: "गोल्ड स्प्रिंग टर्मिनल वाला हाई-फ्रीक्वेंसी स्पीकर डायाफ्राम",
        mr: "गोल्ड स्प्रिंग टर्मिनलसह हाय-फ्रिक्वेन्सी स्पीकर डायाफ्राम",
      },
      caption: {
        en: "Titanium-style dome · Spring push terminals",
        hi: "टाइटेनियम-स्टाइल डोम · स्प्रिंग पुश टर्मिनल",
        mr: "टायटॅनियम-स्टाइल डोम · स्प्रिंग पुश टर्मिनल",
      },
    },
    {
      src: "/images/components/diaphragms/diaphragm-titanium-side.jpg",
      alt: {
        en: "Speaker compression driver diaphragm profile showing push terminals",
        hi: "पुश टर्मिनल के साथ स्पीकर डायाफ्राम का साइड व्यू",
        mr: "पुश टर्मिनलसह स्पीकर डायाफ्रामचे साइड दृश्य",
      },
      caption: {
        en: "Compression driver diaphragm · Side profile",
        hi: "कम्प्रेशन ड्राइवर डायाफ्राम · साइड प्रोफाइल",
        mr: "कॉम्प्रेशन ड्रायव्हर डायाफ्राम · साइड प्रोफाइल",
      },
    },
    {
      src: "/images/components/diaphragms/diaphragm-dark-dome.jpg",
      alt: {
        en: "Top-down view of dark-dome replacement diaphragm with diagonal terminals",
        hi: "डार्क डोम रिप्लेसमेंट डायाफ्राम का टॉप व्यू",
        mr: "डार्क डोम रिप्लेसमेंट डायाफ्रामचे वरचे दृश्य",
      },
      caption: {
        en: "Dark dome diaphragm · Diagonal terminals",
        hi: "डार्क डोम डायाफ्राम · डायगोनल टर्मिनल",
        mr: "डार्क डोम डायाफ्राम · डायगोनल टर्मिनल",
      },
    },
    {
      src: "/images/components/diaphragms/diaphragm-blister-pack.jpg",
      alt: {
        en: "Sealed blister-packed high-frequency diaphragm with side-by-side red and black terminals",
        hi: "सील्ड पैक में हाई-फ्रीक्वेंसी डायाफ्राम",
        mr: "सील्ड पॅकमध्ये हाय-फ्रिक्वेन्सी डायाफ्राम",
      },
      caption: {
        en: "Protective pack · Dual side terminals",
        hi: "प्रोटेक्टिव पैक · डुअल साइड टर्मिनल",
        mr: "प्रोटेक्टिव्ह पॅक · ड्युअल साइड टर्मिनल",
      },
    },
    {
      src: "/images/components/diaphragms/diaphragm-silver-profile.jpg",
      alt: {
        en: "Silver dome diaphragm with textured surround and color-coded terminals",
        hi: "सिल्वर डोम डायाफ्राम, लाल-काले टर्मिनल के साथ",
        mr: "सिल्व्हर डोम डायाफ्राम, लाल-काळ्या टर्मिनलसह",
      },
      caption: {
        en: "Textured surround dome · Red/Black posts",
        hi: "टेक्सचर्ड सराउंड डोम · लाल/काले पोस्ट",
        mr: "टेक्सचर्ड सराउंड डोम · लाल/काळे पोस्ट",
      },
    },
    {
      src: "/images/components/diaphragms/diaphragm-rear-coil.jpg",
      alt: {
        en: "Underside view of replacement speaker diaphragm showing precision alignment ring",
        hi: "रिप्लेसमेंट स्पीकर डायाफ्राम का निचला हिस्सा",
        mr: "रिप्लेसमेंट स्पीकर डायाफ्रामची खालची बाजू",
      },
      caption: {
        en: "Precision alignment base · Rear view",
        hi: "सटीक अलाइनमेंट बेस · रियर व्यू",
        mr: "अचूक अलाइनमेंट बेस · मागील दृश्य",
      },
    },
  ] satisfies ImageAsset[],
  /** Ready-to-swap photo slots for future real photography */
  hmAudio: {
    "10": null as ImageAsset | null,
    "12": null as ImageAsset | null,
    "15": null as ImageAsset | null,
  },
  components: {
    crossovers: [
      {
        src: "/images/components/crossovers/crossover-black-angle.jpg",
        alt: {
          en: "Heavy-duty passive speaker crossover network with copper inductor and power resistors, angled view",
          hi: "कॉपर कॉइल और पावर रेसिस्टर वाला हैवी-ड्यूटी स्पीकर क्रॉसओवर नेटवर्क",
          mr: "कॉपर कॉइल आणि पॉवर रेझिस्टरसह हेवी-ड्युटी स्पीकर क्रॉसओव्हर नेटवर्क",
        },
      },
      {
        src: "/images/components/crossovers/crossover-green-angle.jpg",
        alt: {
          en: "High-frequency protection crossover network board with bulbs and capacitors, angled view",
          hi: "बल्ब प्रोटेक्शन और कैपेसिटर वाला हाई-फ्रीक्वेंसी क्रॉसओवर नेटवर्क बोर्ड",
          mr: "बल्ब प्रोटेक्शन आणि कॅपॅसिटरसह हाय-फ्रिक्वेन्सी क्रॉसओव्हर नेटवर्क बोर्ड",
        },
      },
      {
        src: "/images/components/crossovers/crossover-black-top.jpg",
        alt: {
          en: "Top-down view of black PCB passive speaker crossover network board",
          hi: "ब्लैक पीसीबी स्पीकर क्रॉसओवर नेटवर्क का टॉप व्यू",
          mr: "ब्लॅक पीसीबी स्पीकर क्रॉसओव्हर नेटवर्कचे वरचे दृश्य",
        },
      },
      {
        src: "/images/components/crossovers/crossover-green-top.jpg",
        alt: {
          en: "Top-down view of green PCB speaker crossover network with twin protection lamps",
          hi: "प्रोटेक्शन लैंप के साथ क्रॉसओवर नेटवर्क बोर्ड का टॉप व्यू",
          mr: "प्रोटेक्शन लॅम्पसह क्रॉसओव्हर नेटवर्क बोर्डचे वरचे दृश्य",
        },
      },
    ] satisfies ImageAsset[],
    drivers: null as ImageAsset | null,
    highs: null as ImageAsset | null,
  },
} as const;
