import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { ProductSpecsSection } from './components/ProductSpecsSection';
import { InteractiveGallerySection } from './components/InteractiveGallerySection';
import { JourneyProcessSection } from './components/JourneyProcessSection';
import { ProductsCatalogSection } from './components/ProductsCatalogSection';
import { WholesaleEstimatorSection } from './components/WholesaleEstimatorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { QualitySection } from './components/QualitySection';
import { ContactSection } from './components/ContactSection';
import { ResilientImage } from './components/ResilientImage';
import {
  FaqSection,
  FloatingWhatsApp,
  RecipesSection,
  Reveal,
  TrustBar,
  WhereToFindSection,
} from './components/ImprovementSections';
import { CompanyLogo } from './components/CompanyLogo';
import { CalvesSection } from './components/CalvesSection';
import { OrderWizard, openOrder } from './components/OrderWizard';
import { COMPANY, IMAGES } from './data/company';
import { TRANSLATIONS, type Language } from './data/translations';

const STORAGE_KEY = 'alhala_lang';
const THEME_KEY = 'alhala_theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem(THEME_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'ar';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const content = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = content.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [language, content.metaTitle]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Header
        content={content}
        theme={theme}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
      />

      <main className="flex-1">
        {/* Hero — cinematic full-bleed */}
        <section id="hero" className="relative overflow-hidden bg-deep text-[#f7f1e3]">
          <div className="absolute inset-0">
            <ResilientImage src={IMAGES.heroKunafa} alt={content.hero.imageAlt} loading="eager" className="hero-img w-full h-full object-cover" />
            <div className="hero-vignette absolute inset-0" aria-hidden="true" />
          </div>
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-36 pb-16 sm:pt-44 sm:pb-24 min-h-[92svh] flex flex-col justify-end">
            <p className="hero-rise hero-rise-1 eyebrow !text-[#e3c565] mb-5 flex items-center gap-3">
              <span className="gold-rule inline-block" aria-hidden="true" />
              <span>{content.location} · {content.naturalClaim}</span>
            </p>
            <h1 className="hero-rise hero-rise-2 font-display font-bold leading-[1.15] text-[2.9rem] sm:text-6xl lg:text-7xl max-w-3xl drop-shadow-lg">
              {content.hero.headline}
            </h1>
            <p className="hero-rise hero-rise-3 mt-6 text-base sm:text-xl leading-relaxed text-[#f7f1e3]/88 max-w-2xl">
              {content.hero.descriptionPrefix}{' '}
              <strong className="font-semibold text-white">{content.companyName}</strong>
              {' — '}{content.tagline}. {content.hero.descriptionSuffix}
            </p>
            <div className="hero-rise hero-rise-4 mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button type="button" onClick={() => openOrder()}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-[#0a3520] bg-gradient-to-b from-[#e3c565] to-[#c9a227] hover:brightness-110 rounded-full shadow-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c9a227]">
                <MessageCircle className="w-5 h-5" /><span>{content.hero.ctaPrimary}</span>
              </button>
              <a href="#product" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#f7f1e3] border border-[#f7f1e3]/45 hover:border-[#e3c565] hover:text-[#e3c565] rounded-full glass-card whitespace-nowrap">
                {content.hero.ctaSecondary}
              </a>
            </div>
            <div className="hero-rise hero-rise-4 mt-12 glass-card rounded-2xl px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {content.keySpecs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#e3c565] tabular-nums">{spec.value}</p>
                  <p className="text-sm font-semibold text-white">{spec.label}</p>
                  <p className="text-xs sm:text-sm text-[#f7f1e3]/72 leading-relaxed">{spec.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="tatreez-divider relative" aria-hidden="true" />
        </section>

        <TrustBar content={content.trustBar} />
        <Reveal>
          <ProductSpecsSection content={content.productSection} />
        </Reveal>
        <Reveal>
          <InteractiveGallerySection content={content.gallerySection} />
        </Reveal>
        <JourneyProcessSection language={language} />
        <Reveal>
          <ProductsCatalogSection content={content.productsSection} />
        </Reveal>
        <Reveal>
          <CalvesSection content={content.calvesSection} />
        </Reveal>
        <Reveal>
          <OrderWizard
            content={content.orderWizard}
            products={content.productsSection.items}
            calvesName={content.calvesSection.offers[0].title}
            calfMeatName={content.calvesSection.offers[1].title}
          />
        </Reveal>
        <WholesaleEstimatorSection content={content.estimatorSection} />
        <Reveal>
          <RecipesSection content={content.recipesSection} />
        </Reveal>
        <Reveal>
          <WhereToFindSection content={content.whereToFind} />
        </Reveal>
        <Reveal>
          <FaqSection content={content.faqSection} />
        </Reveal>
        <TestimonialsSection content={content.testimonialsSection} />
        <QualitySection content={content.qualitySection} />
        <ContactSection
          language={language}
          location={content.location}
          content={content.contactSection}
        />
      </main>

      <FloatingWhatsApp content={content.floatingWhatsapp} />

      <div className="tatreez-divider bg-canvas" aria-hidden="true" />
      {/* Rich deep-green footer */}
      <footer className="bg-deep text-[#f7f1e3] pt-14 pb-28 sm:pb-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <CompanyLogo className="w-11 h-11 shadow-xs rounded-lg shrink-0" />
            <div className="space-y-0.5">
              <p className="font-display text-2xl font-bold text-[#f7f1e3]">
                {content.companyName}
              </p>
              <p className="text-sm text-[#e3c565]">
                {content.productName} · {content.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#f7f1e3]/82">
            <a
              href={`https://wa.me/${COMPANY.primaryPhone.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand transition-colors tabular-nums ltr-inline"
            >
              {COMPANY.primaryPhone.display}
            </a>
            <a
              href={`tel:${COMPANY.secondaryPhone.tel}`}
              className="hover:text-brand transition-colors tabular-nums ltr-inline"
            >
              {COMPANY.secondaryPhone.display}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hover:text-brand transition-colors ltr-inline"
            >
              {COMPANY.email}
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t border-[#f7f1e3]/16 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#f7f1e3]/62">
          <p>{content.footer.rights(new Date().getFullYear())}</p>
          <p>{content.storageNote}</p>
        </div>
      </footer>
    </div>
  );
}
