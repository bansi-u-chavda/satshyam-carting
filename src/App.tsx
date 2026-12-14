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
import type {
  KapchiGradeId,
  Language,
  LoadType,
  MaterialId,
  RetiGradeId,
} from './i18n/types';
import type { SiteEstimateResult } from './utils/estimator';
import {
  createInitialInquiryState,
  KAPCHI_GRADE_ORDER,
  RETI_GRADE_ORDER,
  toggleMaterialSelection,
  toggleSubGradeSelection,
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
    setFormState((prev) => {
      const nextMaterials = toggleMaterialSelection(prev.materials, id);
      return {
        ...prev,
        materials: nextMaterials,
        retiGrades: nextMaterials.includes('reti') ? prev.retiGrades : [],
        kapchiGrades: nextMaterials.includes('kapchi') ? prev.kapchiGrades : [],
      };
    });
  };

  const handleToggleRetiGrade = (grade: RetiGradeId) => {
    setFormState((prev) => ({
      ...prev,
      retiGrades: toggleSubGradeSelection(
        prev.retiGrades,
        grade,
        RETI_GRADE_ORDER
      ),
    }));
  };

  const handleToggleKapchiGrade = (grade: KapchiGradeId) => {
    setFormState((prev) => ({
      ...prev,
      kapchiGrades: toggleSubGradeSelection(
        prev.kapchiGrades,
        grade,
        KAPCHI_GRADE_ORDER
      ),
    }));
  };

  const handleSelectMaterialAndScroll = (id: MaterialId, gradeId?: string) => {
    const alreadySelected = formState.materials.includes(id);
    setFormState((prev) => {
      const nextMaterials = alreadySelected
        ? prev.materials
        : toggleMaterialSelection(prev.materials, id);

      let nextRetiGrades = prev.retiGrades;
      if (
        id === 'reti' &&
        gradeId &&
        (RETI_GRADE_ORDER as readonly string[]).includes(gradeId)
      ) {
        const typedGrade = gradeId as RetiGradeId;
        nextRetiGrades = prev.retiGrades.includes(typedGrade)
          ? prev.retiGrades
          : toggleSubGradeSelection(prev.retiGrades, typedGrade, RETI_GRADE_ORDER);
      }

      let nextKapchiGrades = prev.kapchiGrades;
      if (
        id === 'kapchi' &&
        gradeId &&
        (KAPCHI_GRADE_ORDER as readonly string[]).includes(gradeId)
      ) {
        const typedGrade = gradeId as KapchiGradeId;
        nextKapchiGrades = prev.kapchiGrades.includes(typedGrade)
          ? prev.kapchiGrades
          : toggleSubGradeSelection(
              prev.kapchiGrades,
              typedGrade,
              KAPCHI_GRADE_ORDER
            );
      }

      // If user clicks again when already selected without a new grade, toggle off cleanly
      if (
        alreadySelected &&
        nextRetiGrades === prev.retiGrades &&
        nextKapchiGrades === prev.kapchiGrades
      ) {
        const toggledOff = toggleMaterialSelection(prev.materials, id);
        return {
          ...prev,
          materials: toggledOff,
          retiGrades: toggledOff.includes('reti') ? prev.retiGrades : [],
          kapchiGrades: toggledOff.includes('kapchi') ? prev.kapchiGrades : [],
        };
      }

      return {
        ...prev,
        materials: nextMaterials,
        retiGrades: nextRetiGrades,
        kapchiGrades: nextKapchiGrades,
      };
    });

    if (!alreadySelected || gradeId) {
      scrollToInquiry();
    }
  };

  const handleApplyEstimate = (estimate: SiteEstimateResult, note: string) => {
    const defaultRetiGrades: RetiGradeId[] =
      estimate.task === 'plaster'
        ? ['plaster']
        : estimate.materials.includes('reti')
        ? ['rcc']
        : [];
    const defaultKapchiGrades: KapchiGradeId[] = estimate.materials.includes(
      'kapchi'
    )
      ? ['20mm']
      : [];

    setFormState((prev) => ({
      ...prev,
      materials: [...estimate.materials],
      retiGrades: defaultRetiGrades,
      kapchiGrades: defaultKapchiGrades,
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

        <WhatsAppInquiryBuilder
          dict={dict}
          formState={formState}
          onToggleMaterial={handleToggleMaterial}
          onToggleRetiGrade={handleToggleRetiGrade}
          onToggleKapchiGrade={handleToggleKapchiGrade}
          onLoadTypeChange={handleLoadTypeChange}
          onAreaChange={handleAreaChange}
          onNotesChange={handleNotesChange}
          onReset={handleResetInquiry}
        />

        <SiteEstimatorSection
          dict={dict}
          onApplyEstimate={handleApplyEstimate}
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
