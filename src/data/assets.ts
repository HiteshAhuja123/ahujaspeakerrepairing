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

export interface DriverAsset extends ImageAsset {
  model: string;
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
      src: "/images/brand/visiting-card-clean.jpg",
      alt: {
        en: "Original AHUJA SPEAKERS visiting card showing P. D. Ahuja, address and hours",
        hi: "AHUJA SPEAKERS का मूल विज़िटिंग कार्ड — पी. डी. आहूजा, पता और समय",
        mr: "AHUJA SPEAKERS चे मूळ व्हिजिटिंग कार्ड — पी. डी. आहूजा, पत्ता व वेळ",
      },
    },
    interior: {
      src: "/images/shop/shop-interior.jpg",
      alt: {
        en: "AHUJA SPEAKERS shop entrance and walk-in service counter under the DJ Speakers Repairing & Reconing signboard",
        hi: "डीजे स्पीकर रिपेयरिंग व रीकोनिंग बोर्ड के नीचे AHUJA SPEAKERS की दुकान और सर्विस काउंटर",
        mr: "डीजे स्पीकर रिपेअरिंग व रिकोनिंग बोर्डखाली AHUJA SPEAKERS चे दुकान व सर्व्हिस काउंटर",
      },
    },
    counterInspection: {
      src: "/images/shop/counter-inspection.jpg",
      alt: {
        en: "DJ operators inspecting a speaker directly at the AHUJA SPEAKERS workshop counter",
        hi: "AHUJA SPEAKERS काउंटर पर ग्राहकों के साथ डीजे स्पीकर की सीधी जाँच",
        mr: "AHUJA SPEAKERS काउंटरवर ग्राहकांसोबत डीजे स्पीकरची थेट तपासणी",
      },
    },
    speakerRacks: {
      src: "/images/shop/speaker-racks.jpg",
      alt: {
        en: "Organized workshop shelves holding reconed and repaired DJ speakers of all sizes ready for pickup",
        hi: "वर्कशॉप के शेल्फ पर सभी साइज के रिपेयर व रीकोन किए हुए डीजे स्पीकर",
        mr: "वर्कशॉपमधील रॅक्सवर सर्व साईजचे रिपेअर व रिकोन केलेले डीजे स्पीकर्स",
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
  hmAudioGallery: [
    {
      src: "/images/hm-audio/hm-audio-rear-hero.jpg",
      alt: {
        en: "HM AUDIO professional DJ loudspeaker rear three-quarter view showing magnet assembly, cast basket and braided copper leads",
        hi: "HM AUDIO प्रोफेशनल डीजे लाउडस्पीकर — मैग्नेट, कास्ट बास्केट और कॉपर लीड्स",
        mr: "HM AUDIO प्रोफेशनल डीजे लाउडस्पीकर — मॅग्नेट, कास्ट बास्केट व कॉपर लीड्स",
      },
      caption: {
        en: "HM AUDIO · Rear & Cast Basket",
        hi: "HM AUDIO · रियर और कास्ट बास्केट",
        mr: "HM AUDIO · मागील बाजू व कास्ट बास्केट",
      },
    },
    {
      src: "/images/hm-audio/hm-audio-front-cone.jpg",
      alt: {
        en: "HM AUDIO professional loudspeaker front cone with dual red-stitched surround and black cast mounting rim",
        hi: "HM AUDIO स्पीकर का फ्रंट कोन और रेड स्टिच्ड सराउंड",
        mr: "HM AUDIO स्पीकरचा फ्रंट कोन व रेड स्टिच्ड सराउंड",
      },
      caption: {
        en: "Front Cone · Dual Red Stitching",
        hi: "फ्रंट कोन · डुअल रेड स्टिचिंग",
        mr: "फ्रंट कोन · ड्युअल रेड स्टिचिंग",
      },
    },
    {
      src: "/images/hm-audio/hm-audio-high-angle.jpg",
      alt: {
        en: "HM AUDIO speaker top-rear view showing HM AUDIO magnet plate and heavy-duty vented pole piece",
        hi: "HM AUDIO स्पीकर का टॉप-रियर मैग्नेट व्यू",
        mr: "HM AUDIO स्पीकरचे टॉप-रिअर मॅग्नेट दृश्य",
      },
      caption: {
        en: "Magnet Backplate & Venting",
        hi: "मैग्नेट बैकप्लेट और वेंटिंग",
        mr: "मॅग्नेट बॅकप्लेट व व्हेंटिंग",
      },
    },
    {
      src: "/images/hm-audio/hm-audio-basket-terminals.jpg",
      alt: {
        en: "HM AUDIO speaker low profile showing cast aluminum struts and color-coded push terminals",
        hi: "HM AUDIO स्पीकर का साइड प्रोफाइल — मजबूत बास्केट और टर्मिनल",
        mr: "HM AUDIO स्पीकरची लो-प्रोफाइल बाजू — कास्ट बास्केट व टर्मिनल",
      },
      caption: {
        en: "Cast Chassis & Push Terminals",
        hi: "कास्ट चेसिस और पुश टर्मिनल",
        mr: "कास्ट चेसिस व पुश टर्मिनल",
      },
    },
    {
      src: "/images/hm-audio/hm-audio-side-profile.jpg",
      alt: {
        en: "HM AUDIO professional speaker side elevation showing motor depth and frame structure",
        hi: "HM AUDIO स्पीकर का पूरा साइड व्यू",
        mr: "HM AUDIO स्पीकरचे संपूर्ण साइड दृश्य",
      },
      caption: {
        en: "Full Side Elevation",
        hi: "फुल साइड व्यू",
        mr: "संपूर्ण साइड प्रोफाइल",
      },
    },
  ] satisfies ImageAsset[],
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
    drivers: [
      {
        model: "HF-450",
        src: "/images/components/drivers/hf-450-driver.jpg",
        alt: {
          en: "HF-450 professional black finned high-frequency compression driver",
          hi: "HF-450 प्रोफेशनल ब्लैक हाई-फ्रीक्वेंसी कम्प्रेशन ड्राइवर",
          mr: "HF-450 प्रोफेशनल ब्लॅक हाय-फ्रिक्वेन्सी कॉम्प्रेशन ड्रायव्हर",
        },
        caption: {
          en: "HF-450 Compression Driver",
          hi: "HF-450 कम्प्रेशन ड्राइवर",
          mr: "HF-450 कॉम्प्रेशन ड्रायव्हर",
        },
      },
      {
        model: "HRV 450 Plus",
        src: "/images/components/drivers/hrv-450-plus-driver.jpg",
        alt: {
          en: "HRV 450 Plus professional compression driver with finned aluminum housing",
          hi: "HRV 450 Plus प्रोफेशनल कम्प्रेशन ड्राइवर",
          mr: "HRV 450 Plus प्रोफेशनल कॉम्प्रेशन ड्रायव्हर",
        },
        caption: {
          en: "HRV 450 Plus Compression Driver",
          hi: "HRV 450 Plus कम्प्रेशन ड्राइवर",
          mr: "HRV 450 Plus कॉम्प्रेशन ड्रायव्हर",
        },
      },
      {
        model: "HF-518",
        src: "/images/components/drivers/hf-518-driver.jpg",
        alt: {
          en: "HF-518 professional high-frequency compression driver with finned aluminum housing",
          hi: "HF-518 प्रोफेशनल हाई-फ्रीक्वेंसी कम्प्रेशन ड्राइवर",
          mr: "HF-518 प्रोफेशनल हाय-फ्रिक्वेन्सी कॉम्प्रेशन ड्रायव्हर",
        },
        caption: {
          en: "HF-518 Compression Driver",
          hi: "HF-518 कम्प्रेशन ड्राइवर",
          mr: "HF-518 कॉम्प्रेशन ड्रायव्हर",
        },
      },
      {
        model: "HF-750",
        src: "/images/components/drivers/hf-750-driver.jpg",
        alt: {
          en: "HF-750 heavy-duty high-frequency compression driver with machined aluminum fins",
          hi: "HF-750 हैवी-ड्यूटी हाई-फ्रीक्वेंसी कम्प्रेशन ड्राइवर",
          mr: "HF-750 हेवी-ड्युटी हाय-फ्रिक्वेन्सी कॉम्प्रेशन ड्रायव्हर",
        },
        caption: {
          en: "HF-750 Compression Driver",
          hi: "HF-750 कम्प्रेशन ड्राइवर",
          mr: "HF-750 कॉम्प्रेशन ड्रायव्हर",
        },
      },
      {
        model: "D 26 HF",
        src: "/images/components/drivers/d26-hf-driver.jpg",
        alt: {
          en: "D 26 HF screw-on high-frequency compression driver with mesh throat",
          hi: "D 26 HF हाई-फ्रीक्वेंसी कम्प्रेशन ड्राइवर",
          mr: "D 26 HF हाय-फ्रिक्वेन्सी कॉम्प्रेशन ड्रायव्हर",
        },
        caption: {
          en: "D 26 HF Compression Driver",
          hi: "D 26 HF कम्प्रेशन ड्राइवर",
          mr: "D 26 HF कॉम्प्रेशन ड्रायव्हर",
        },
      },
    ] satisfies DriverAsset[],
    highs: [
      {
        model: "7×3 Cast Al",
        src: "/images/components/highs/flare-7x3-cast-aluminium.jpg",
        alt: {
          en: "7 x 3 inch cast aluminium high-frequency horn flare with 1-1/4 inch thread",
          hi: "7 x 3 इंच कास्ट एल्युमिनियम हाई-फ्रीक्वेंसी फ्लेयर",
          mr: "7 x 3 इंच कास्ट ॲल्युमिनियम हाय-फ्रिक्वेन्सी फ्लेअर",
        },
        caption: {
          en: "7×3 Cast Aluminium HF Flare · 1¼\" Thread",
          hi: "7×3 कास्ट एल्युमिनियम एचएफ फ्लेयर · 1¼\" थ्रेड",
          mr: "7×3 कास्ट ॲल्युमिनियम एचएफ फ्लेअर · 1¼\" थ्रेड",
        },
      },
      {
        model: "10×4 PVC",
        src: "/images/components/highs/flare-10x4-pvc.jpg",
        alt: {
          en: "10 x 4 inch heavy-duty PVC high-frequency horn flare",
          hi: "10 x 4 इंच पीवीसी हाई-फ्रीक्वेंसी फ्लेयर",
          mr: "10 x 4 इंच पीव्हीसी हाय-फ्रिक्वेन्सी फ्लेअर",
        },
        caption: {
          en: "10×4 inch PVC HF Flare",
          hi: "10×4 इंच पीवीसी एचएफ फ्लेयर",
          mr: "10×4 इंच पीव्हीसी एचएफ फ्लेअर",
        },
      },
    ] satisfies DriverAsset[],
  },
} as const;
