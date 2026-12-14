import { useEffect, useRef, useState } from 'react';
import { FaqAndMapSection } from './components/FaqAndMapSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MaterialsSection } from './components/MaterialsSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ProofAndSupplySection } from './components/ProofAndSupplySection';
import { SiteEstimatorSection } from './components/SiteEstimatorSection';
import { WhatsAppInquiryBuilder } from './components/WhatsAppInquiryBuilder';
import {
  getDictionary,
  loadStoredLanguage,
  saveStoredLanguage,
} from './i18n';
import type { Language, LoadType, MaterialId } from './i18n/types';
import type { SiteEstimateResult } from './utils/estimator';
import {
  createInitialInquiryState,
  toggleMaterialSelection,
  type InquiryFormState,
} from './utils/inquiry';

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadStoredLanguage());
  const [isFading, setIsFading] = useState(false);
  const fadeTimerRef = useRef<number | null>(null);

  const [formState, setFormState] = useState<InquiryFormState>(() =>
    createInitialInquiryState()
  );

  const dict = getDictionary(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict.meta.title;

    // Sync canonical & og:url dynamically to current origin + pathname
    const currentUrl = window.location.origin + window.location.pathname;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = currentUrl;
    }
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = currentUrl;
    }
  }, [lang, dict.meta.title]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  const handleLanguageChange = (nextLang: Language) => {
    if (nextLang === lang) {
      return;
    }

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }

    setIsFading(true);
    saveStoredLanguage(nextLang);

    // Clean 180ms opacity cross-fade: dip briefly, swap dictionary, restore opacity
    fadeTimerRef.current = window.setTimeout(() => {
      setLang(nextLang);
      setIsFading(false);
      fadeTimerRef.current = null;
    }, 90);
  };

  const scrollToInquiry = () => {
    const target = document.getElementById('inquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleMaterial = (id: MaterialId) => {
    setFormState((prev) => ({
      ...prev,
      materials: toggleMaterialSelection(prev.materials, id),
    }));
  };

  const handleSelectMaterialAndScroll = (id: MaterialId) => {
    const alreadySelected = formState.materials.includes(id);
    setFormState((prev) => ({
      ...prev,
      materials: toggleMaterialSelection(prev.materials, id),
    }));
    if (!alreadySelected) {
      scrollToInquiry();
    }
  };

  const handleApplyEstimate = (estimate: SiteEstimateResult, note: string) => {
    setFormState((prev) => ({
      ...prev,
      materials: [...estimate.materials],
      loadType: estimate.recommendedLoad,
      notes: note,
    }));
    scrollToInquiry();
  };

  const handleSelectDeliveryZone = (areaLabel: string) => {
    setFormState((prev) => ({
      ...prev,
      deliveryArea: areaLabel,
    }));
    scrollToInquiry();
  };

  const handleLoadTypeChange = (loadType: LoadType) => {
    setFormState((prev) => ({ ...prev, loadType }));
  };

  const handleAreaChange = (deliveryArea: string) => {
    setFormState((prev) => ({ ...prev, deliveryArea }));
  };

  const handleNotesChange = (notes: string) => {
    setFormState((prev) => ({ ...prev, notes }));
  };

  const handleResetInquiry = () => {
    setFormState(createInitialInquiryState());
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <Header
        lang={lang}
        dict={dict}
        onLanguageChange={handleLanguageChange}
      />

      <main
        id="main-content"
        className={`lang-transition ${isFading ? 'lang-transition-fading' : ''}`}
      >
        <HeroSection dict={dict} />

        <MaterialsSection
          dict={dict}
          selectedMaterials={formState.materials}
          onSelectMaterialAndScroll={handleSelectMaterialAndScroll}
        />

        <SiteEstimatorSection
          dict={dict}
          onApplyEstimate={handleApplyEstimate}
        />

        <WhatsAppInquiryBuilder
          dict={dict}
          formState={formState}
          onToggleMaterial={handleToggleMaterial}
          onLoadTypeChange={handleLoadTypeChange}
          onAreaChange={handleAreaChange}
          onNotesChange={handleNotesChange}
          onReset={handleResetInquiry}
        />

        <ProofAndSupplySection
          dict={dict}
          activeArea={formState.deliveryArea}
          onSelectDeliveryZone={handleSelectDeliveryZone}
        />

        <FaqAndMapSection dict={dict} />
      </main>

      <div
        className={`lang-transition ${isFading ? 'lang-transition-fading' : ''}`}
      >
        <Footer dict={dict} />
      </div>

      <MobileStickyBar dict={dict} formState={formState} />
    </div>
  );
}
