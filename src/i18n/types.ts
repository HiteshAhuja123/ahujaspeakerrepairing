export type Locale = "en" | "hi" | "mr";

export const LOCALES: readonly { code: Locale; label: string; nativeLabel: string; shortLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English", shortLabel: "EN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", shortLabel: "हिं" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी", shortLabel: "मरा" },
] as const;

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    hmAudio: string;
    components: string;
    contact: string;
    whatsappCta: string;
    callCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supportingCopy: string;
    ctaExplore: string;
    ctaBook: string;
    ctaWhatsapp: string;
    stripLeft: string;
    stripRight: string;
    scrollLabel: string;
  };
  legacy: {
    eyebrow: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    pillars: {
      label: string;
      value: string;
      detail: string;
    }[];
    audienceLabel: string;
    audiences: string[];
    storefrontCaption: string;
  };
  repair: {
    eyebrow: string;
    heading: string;
    intro: string;
    allSizesBadge: string;
    allSizesTitle: string;
    allSizesBody: string;
    capabilities: {
      code: string;
      title: string;
      description: string;
    }[];
    processHeading: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
    collectionNote: string;
    ctaWhatsapp: string;
    ctaBookPreview: string;
  };
  hmAudio: {
    eyebrow: string;
    heading: string;
    intro: string;
    ownBrandBadge: string;
    photoPendingLabel: string;
    models: {
      size: "10" | "12" | "15";
      sizeLabel: string;
      title: string;
      role: string;
      description: string;
      cta: string;
      whatsappMessage: string;
    }[];
    bottomNote: string;
  };
  components: {
    eyebrow: string;
    heading: string;
    intro: string;
    diaphragmGalleryTitle: string;
    diaphragmGalleryHint: string;
    items: {
      id: "diaphragms" | "crossovers" | "drivers" | "highs";
      code: string;
      title: string;
      subtitle: string;
      description: string;
      cta: string;
      whatsappMessage: string;
      photoNote?: string;
    }[];
  };
  anatomy: {
    eyebrow: string;
    phaseBadge: string;
    heading: string;
    intro: string;
    disclaimer: string;
    features: {
      title: string;
      description: string;
    }[];
    diagramTitle: string;
    diagramSubtitle: string;
    calloutParts: {
      id: string;
      label: string;
      role: string;
    }[];
    ctaNotify: string;
  };
  workshop: {
    eyebrow: string;
    heading: string;
    intro: string;
    counterTitle: string;
    counterCopy: string;
    cardTitle: string;
    cardCopy: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    addressLabel: string;
    ownerLabel: string;
    phoneLabel: string;
    hoursHeading: string;
    openDays: string;
    openTime: string;
    closedDay: string;
    closedLabel: string;
    weeklyHolidayNote: string;
    ctaWhatsapp: string;
    ctaCall: string;
    ctaDirections: string;
    nearbyHeading: string;
    bookingBannerBadge: string;
    bookingBannerTitle: string;
    bookingBannerCopy: string;
    bookingBannerCta: string;
  };
  footer: {
    tagline: string;
    exploreHeading: string;
    offeringsHeading: string;
    visitHeading: string;
    offerings: string[];
    rights: string;
    locationStamp: string;
  };
  whatsappMessages: {
    general: string;
    repair: string;
    hmAudioGeneral: string;
    componentsGeneral: string;
    anatomyInterest: string;
  };
  /**
   * Phase 2 Online Booking & Notification Dictionary.
   * Pre-wired across English, Hindi, and Marathi so Phase 2 integrates cleanly.
   */
  booking: {
    pageTitle: string;
    pageEyebrow: string;
    pageSubtitle: string;
    backToHome: string;
    modalTitle: string;
    modalBadge: string;
    modalSubtitle: string;
    phase1Notice: string;
    fallbackWhatsappCta: string;
    fallbackCallCta: string;
    closeLabel: string;
    services: {
      id: string;
      label: string;
      hint: string;
    }[];
    timeWindows: {
      id: string;
      label: string;
    }[];
    quickIssues: string[];
    otherSizeLabel: string;
    problemPlaceholder: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    photoWhatsappTip: string;
    mondayBadge: string;
    orPickDate: string;
    summaryHeading: string;
    openWhatsappAgain: string;
    copyMessage: string;
    copiedMessage: string;
    bookAnother: string;
    fields: {
      serviceType: string;
      speakerSize: string;
      speakerSizeOther: string;
      quantity: string;
      problemDescription: string;
      uploadPhotos: string;
      uploadVideoOptional: string;
      uploadGuidance: string;
      preferredDate: string;
      preferredTime: string;
      customerName: string;
      mobileNumber: string;
    };
    actions: {
      submitRequest: string;
      confirmBooking: string;
      declineBooking: string;
      rescheduleBooking: string;
    };
    statuses: {
      pending: string;
      confirmed: string;
      rescheduled: string;
      declined: string;
      cancelled: string;
      completed: string;
    };
    messages: {
      manualApprovalNote: string;
      mondayClosedError: string;
      requiredFieldError: string;
      invalidPhoneError: string;
      slotUnavailableError: string;
      uploadTooLargeError: string;
      requestSubmittedSuccess: string;
      referenceLabel: string;
    };
  };
}
