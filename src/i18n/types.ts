export type Language = 'en' | 'gu';

export type MaterialId = 'reti' | 'eat' | 'kapchi' | 'tiles';

export type LoadType = 'tractor' | 'dumper' | 'project' | 'retail';

export type RetiGradeId = 'plaster' | 'rcc' | 'msand' | 'filling' | 'advice';

export type KapchiGradeId =
  | '6mm'
  | '10mm'
  | '20mm'
  | '40mm'
  | 'dust'
  | 'advice';

export interface MaterialGradeSpec {
  id: string;
  shortLabel: string;
  title: string;
  spec: string;
  useCase: string;
}

export interface MaterialItem {
  id: MaterialId;
  index: string;
  name: string;
  localName: string;
  gradeLabel: string;
  gradeValue: string;
  useCaseLabel: string;
  useCaseValue: string;
  description: string;
  selectCta: string;
  selectedCta: string;
  gradesHeading?: string;
  grades?: MaterialGradeSpec[];
}

export interface TranslationDictionary {
  meta: {
    title: string;
    businessName: string;
    altName: string;
    proprietorLabel: string;
    proprietorName: string;
    phoneDisplay: string;
    hoursShort: string;
    locationShort: string;
  };
  nav: {
    materials: string;
    estimator: string;
    supply: string;
    inquiry: string;
    yard: string;
    switchToEn: string;
    switchToGu: string;
    skipToContent: string;
  };
  social: {
    kicker: string;
    title: string;
    subtitle: string;
    instagramLabel: string;
    instagramTitle: string;
    instagramDesc: string;
    instagramCta: string;
    facebookLabel: string;
    facebookTitle: string;
    facebookDesc: string;
    facebookCta: string;
    followOnInstagram: string;
    visitFacebook: string;
  };
  hero: {
    statusOpen: string;
    statusClosed: string;
    kickerCity: string;
    kickerTenure: string;
    kickerSupply: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    yardPhotoAlt: string;
    yardSpecLocation: string;
    yardSpecMode: string;
    yardSpecYears: string;
    statYearsValue: string;
    statYearsLabel: string;
    statGoogleValue: string;
    statGoogleLabel: string;
    statJustdialValue: string;
    statJustdialLabel: string;
    statHoursValue: string;
    statHoursLabel: string;
  };
  materials: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    selectedCountPrefix: string;
    selectedCountSuffix: string;
    goToInquiry: string;
    filters: {
      all: string;
      rcc: string;
      masonry: string;
      roofing: string;
    };
    items: Record<MaterialId, MaterialItem>;
  };
  estimator: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    taskLabel: string;
    areaLabel: string;
    areaUnitShort: string;
    presetsLabel: string;
    resultTitle: string;
    recommendedLoadLabel: string;
    disclaimer: string;
    applyCta: string;
    appliedNote: string;
    units: {
      brass: string;
      bricks: string;
      tiles: string;
    };
    tasks: {
      rcc: { label: string; spec: string };
      masonry: { label: string; spec: string };
      plaster: { label: string; spec: string };
      roofing: { label: string; spec: string };
    };
  };
  process: {
    sectionKicker: string;
    sectionTitle: string;
    steps: {
      index: string;
      title: string;
      desc: string;
    }[];
    zonesLabel: string;
    zonesHint: string;
  };
  supplyProof: {
    sectionKicker: string;
    sectionTitle: string;
    wholesaleTitle: string;
    wholesaleTag: string;
    wholesaleDesc: string;
    wholesalePoints: string[];
    retailTitle: string;
    retailTag: string;
    retailDesc: string;
    retailPoints: string[];
    reputationKicker: string;
    reputationTitle: string;
    googleRatingValue: string;
    googleRatingLabel: string;
    googleQuoteOriginal: string;
    googleQuoteTranslation: string;
    googleQuoteAttribution: string;
    justdialRatingValue: string;
    justdialRatingLabel: string;
    justdialNote: string;
    tenureValue: string;
    tenureLabel: string;
    specsTitle: string;
    specProprietorLabel: string;
    specProprietorValue: string;
    specExperienceLabel: string;
    specExperienceValue: string;
    specLandmarkLabel: string;
    specLandmarkValue: string;
    specHoursLabel: string;
    specHoursValue: string;
  };
  inquiry: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    stepMaterials: string;
    stepMaterialsHint: string;
    retiGradePrompt: string;
    kapchiGradePrompt: string;
    gradeOptionalHint: string;
    retiGrades: Record<RetiGradeId, { chip: string; messageLabel: string }>;
    kapchiGrades: Record<KapchiGradeId, { chip: string; messageLabel: string }>;
    stepLoadType: string;
    loads: Record<LoadType, { label: string; hint: string }>;
    stepArea: string;
    areaPlaceholder: string;
    areaQuickLabel: string;
    stepNotes: string;
    notesPlaceholder: string;
    submitCta: string;
    copyCta: string;
    copiedCta: string;
    resetCta: string;
    previewTitle: string;
    previewRecipient: string;
    previewEmptyHint: string;
    errors: {
      heading: string;
      materialsRequired: string;
      areaRequired: string;
    };
    whatsappTemplate: {
      greeting: string;
      materialsLabel: string;
      loadTypeLabel: string;
      areaLabel: string;
      notesLabel: string;
      closing: string;
    };
    quickWhatsAppGreeting: string;
  };
  faq: {
    sectionKicker: string;
    sectionTitle: string;
    items: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
  yard: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    addressLabel: string;
    addressFull: string;
    landmarkLabel: string;
    landmarkValue: string;
    hoursLabel: string;
    hoursValue: string;
    contactLabel: string;
    proprietorLabel: string;
    directionsCta: string;
    callCta: string;
    mapTitle: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactTitle: string;
    socialTitle: string;
    hoursNote: string;
    copyright: string;
  };
  mobileBar: {
    callNow: string;
    whatsapp: string;
  };
  areas: {
    id: string;
    label: string;
  }[];
}
