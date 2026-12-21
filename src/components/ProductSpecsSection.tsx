import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import type { SiteContent, TranslatedGalleryItem } from '../data/translations';
import { ResilientImage } from './ResilientImage';

type SpecTab = 'specs' | 'ingredients' | 'storage';

interface ProductSpecsSectionProps {
  content: SiteContent['productSection'];
}

export function ProductSpecsSection({ content }: ProductSpecsSectionProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>('specs');
  const [selectedImage, setSelectedImage] =
    useState<TranslatedGalleryItem | null>(null);

  const tabOptions: { id: SpecTab; label: string }[] = [
    { id: 'specs', label: content.tabs.specs },
    { id: 'ingredients', label: content.tabs.ingredients },
    { id: 'storage', label: content.tabs.storage },
  ];

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="product"
      className="py-20 sm:py-24 border-t border-border-hairline bg-surface"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-sm font-medium text-brand mb-3">
            {content.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight mb-4">
            {content.heading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {content.description}
          </p>
        </div>

        {/* 3-Column Photo Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {content.gallery.map((item) => (
            <figure key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedImage(item)}
                className="relative block w-full overflow-hidden rounded-lg bg-surface-tint aspect-[4/3] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                aria-label={content.zoomLabel(item.caption)}
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 end-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-ink/70 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="pt-4">
                <h3 className="text-base font-semibold text-ink mb-1">
                  {item.caption}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {item.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Interactive Specifications Panel */}
        <div className="border border-border-hairline rounded-xl bg-canvas p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-hairline">
            <div>
              <h3 className="text-xl font-semibold text-ink">
                {content.cardTitle}
              </h3>
              <p className="text-sm text-ink-muted mt-1">
                {content.cardSubtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={content.tabsAriaLabel}
              className="inline-flex items-center gap-1 p-1 bg-surface-tint rounded-lg overflow-x-auto max-w-full"
            >
              {tabOptions.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                      isActive
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6" role="tabpanel">
            {activeTab === 'specs' && (
              <dl className="divide-y divide-border-hairline">
                {content.specRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6"
                  >
                    <dt className="text-sm font-medium text-ink-muted">
                      {row.label}
                    </dt>
                    <dd className="text-base font-semibold text-ink tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {activeTab === 'ingredients' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                {content.ingredients.map((item) => (
                  <div
                    key={item.index}
                    className="pb-5 border-b border-border-hairline sm:border-b-0 sm:pb-0"
                  >
                    <p className="text-sm font-semibold text-brand tabular-nums mb-1.5">
                      {item.index}
                    </p>
                    <h4 className="text-base font-semibold text-ink mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'storage' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.storagePoints.map((point) => (
                  <div key={point.number}>
                    <p className="text-sm font-semibold text-brand tabular-nums mb-1.5">
                      {point.number}
                    </p>
                    <h4 className="text-base font-semibold text-ink mb-2">
                      {point.title}
                    </h4>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.caption}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label={content.closeLightbox}
              className="absolute top-3 end-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-ink/75 text-white hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" />
            </button>
            <ResilientImage
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full max-h-[75vh] object-contain bg-ink"
            />
            <div className="px-6 py-4 bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-base font-semibold text-ink">
                {selectedImage.caption}
              </p>
              <p className="text-sm text-ink-muted">{selectedImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
