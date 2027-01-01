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
  WholesaleOrderForm,
} from './components/ImprovementSections';
import { CompanyLogo } from './components/CompanyLogo';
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
        {/* Hero Section */}
        <section id="hero" className="pt-6 pb-14 sm:pt-16 sm:pb-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Hero Copy */}
              <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center">
                <p className="text-sm font-medium text-ink-muted mb-4 flex flex-wrap items-center gap-2">
                  <span>{content.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-brand font-semibold">
                    {content.naturalClaim}
                  </span>
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-ink leading-[1.25] mb-5">
                  {content.hero.headline}
                </h1>

                <p className="text-base sm:text-lg text-ink-muted leading-relaxed mb-8 max-w-xl">
                  {content.hero.descriptionPrefix}{' '}
                  <strong className="font-semibold text-ink">
                    {content.companyName}
                  </strong>
                  {' — '}
                  {content.tagline}. {content.hero.descriptionSuffix}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(content.floatingWhatsapp.message)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg shadow-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.hero.ctaPrimary}</span>
                  </a>
                  <a
                    href="#product"
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-ink hover:text-brand border-b border-border-hairline hover:border-brand transition-colors whitespace-nowrap shrink-0"
                  >
                    {content.hero.ctaSecondary}
                  </a>
                </div>
              </div>

              {/* Hero Focal Image */}
              <div className="order-1 lg:order-2 lg:col-span-7 -mx-5 sm:mx-0">
                <figure className="h-full flex flex-col">
                  <div className="relative overflow-hidden sm:rounded-xl bg-surface-tint aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[430px]">
                    <ResilientImage
                      src={IMAGES.heroKunafa}
                      alt={content.hero.imageAlt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </figure>
              </div>
            </div>

            {/* Full-width 4-column Key Specs Strip */}
            <div className="mt-12 sm:mt-16 pt-8 border-t border-border-hairline grid grid-cols-2 lg:grid-cols-4 gap-8">
              {content.keySpecs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-ink tabular-nums">
                    {spec.value}
                  </p>
                  <p className="text-sm font-semibold text-brand">
                    {spec.label}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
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
          <WholesaleOrderForm
            content={content.wholesaleForm}
            products={content.productsSection.items}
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

      {/* Quiet Footer */}
      <footer className="border-t border-border-hairline bg-canvas pt-10 pb-24 sm:pb-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <CompanyLogo className="w-11 h-11 shadow-xs rounded-lg shrink-0" />
            <div className="space-y-0.5">
              <p className="font-display text-xl font-bold text-ink">
                {content.companyName}
              </p>
              <p className="text-sm text-ink-muted">
                {content.productName} · {content.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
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

        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-border-hairline/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>{content.footer.rights(new Date().getFullYear())}</p>
          <p>{content.storageNote}</p>
        </div>
      </footer>
    </div>
  );
}
