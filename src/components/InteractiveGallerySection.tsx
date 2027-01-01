import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface InteractiveGallerySectionProps {
  content: SiteContent['gallerySection'];
}

export function InteractiveGallerySection({
  content,
}: InteractiveGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<
    SiteContent['gallerySection']['items'][0] | null
  >(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredItems =
    activeCategory === 'all'
      ? content.items
      : content.items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section id="gallery" className="py-20 sm:py-24 border-t border-border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-brand mb-3">
              {content.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight max-w-xl">
              {content.heading}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed mt-3 max-w-2xl">
              {content.description}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="فئات معرض الصور"
            className="flex flex-wrap gap-1 p-1 bg-surface border border-border-hairline rounded-lg self-start"
          >
            {content.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    isActive
                      ? 'bg-brand text-white shadow-xs'
                      : 'text-ink-muted hover:text-ink hover:bg-surface-tint'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className="group flex flex-col bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <button
                type="button"
                onClick={() => { setSelectedImage(item); setZoomed(false); }}
                className="relative block w-full overflow-hidden bg-surface-tint aspect-[4/3] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                aria-label={`تكبير صورة: ${item.caption}`}
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 end-3 inline-flex items-center justify-center w-10 h-10 rounded-md bg-ink/75 text-white opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity backdrop-blur-xs">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-base font-semibold text-ink mb-1">
                    {item.caption}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.caption}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="إغلاق معاينة الصورة"
              className="absolute top-3 end-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-ink/75 text-white hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-pressed={zoomed}
              className={`block w-full overflow-hidden bg-ink ${
                zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <ResilientImage
                src={selectedImage.src}
                alt={selectedImage.alt}
                className={`w-full max-h-[75vh] object-contain transition-transform duration-300 ${
                  zoomed ? 'scale-150' : 'scale-100'
                }`}
              />
            </button>
            <div className="px-6 py-4 bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-border-hairline">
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
