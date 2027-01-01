import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  CalendarClock,
  ChevronDown,
  Leaf,
  MapPin,
  MessageCircle,
  Milk,
  Truck,
} from 'lucide-react';
import { COMPANY, SALES_POINTS } from '../data/company';
import type { SiteContent } from '../data/translations';

/* Light reveal-on-scroll wrapper (respects prefers-reduced-motion in CSS) */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}

const TRUST_ICONS = [Leaf, Milk, CalendarClock, Truck];

export function TrustBar({ content }: { content: SiteContent['trustBar'] }) {
  return (
    <div className="border-y border-border-hairline bg-brand-soft/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
        {content.items.map((item, i) => {
          const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
          return (
            <div key={item.title} className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand text-white shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display font-bold text-ink leading-snug">
                  {item.title}
                </span>
                <span className="block text-sm text-ink-muted leading-snug">
                  {item.detail}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FloatingWhatsApp({
  content,
}: {
  content: SiteContent['floatingWhatsapp'];
}) {
  const href = `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
    content.message
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={content.label}
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-brand hover:bg-brand-hover text-white font-semibold shadow-xl ring-2 ring-[#c9a227]/70 ring-offset-2 ring-offset-transparent hover:-translate-y-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="text-sm">{content.label}</span>
    </a>
  );
}

interface WholesaleOrderFormProps {
  content: SiteContent['wholesaleForm'];
  products: SiteContent['productsSection']['items'];
}

export function WholesaleOrderForm({
  content,
  products,
}: WholesaleOrderFormProps) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [product, setProduct] = useState(products[0]?.name ?? '');
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-border-hairline bg-surface text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-brand';

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(content.errorName);
      return;
    }
    setError('');
    const message = content.message({
      name: name.trim(),
      city: city.trim(),
      product,
      quantity: quantity.trim(),
    });
    window.open(
      `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noreferrer'
    );
  };

  return (
    <section
      id="wholesale-order"
      className="py-20 sm:py-24 border-t border-border-hairline bg-brand-soft/50"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold text-brand mb-3">{content.kicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight max-w-xl">
          {content.heading}
        </h2>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed mt-3 max-w-2xl">
          {content.description}
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-2">
              {content.nameLabel}
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={content.namePlaceholder}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-2">
              {content.cityLabel}
            </span>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={content.cityPlaceholder}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-2">
              {content.productLabel}
            </span>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className={inputClass}
            >
              {products.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-2">
              {content.quantityLabel}
            </span>
            <input
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder={content.quantityPlaceholder}
              className={inputClass}
            />
          </label>
          <div className="sm:col-span-2 lg:col-span-4">
            {error && (
              <p role="alert" className="text-sm font-medium text-red-600 mb-3">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>{content.submitButton}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export function WhereToFindSection({
  content,
}: {
  content: SiteContent['whereToFind'];
}) {
  const href = `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
    content.cta
  )}`;
  return (
    <section
      id="where"
      className="py-20 sm:py-24 border-t border-border-hairline bg-canvas"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold text-brand mb-3">{content.kicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
          {content.heading}
        </h2>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed mt-3 max-w-2xl">
          {content.description}
        </p>

        {SALES_POINTS.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SALES_POINTS.map((point) => (
              <div
                key={`${point.name}-${point.city}`}
                className="bg-surface border border-border-hairline rounded-xl p-6"
              >
                <p className="flex items-center gap-2 font-display font-bold text-ink">
                  <MapPin className="w-5 h-5 text-brand" aria-hidden="true" />
                  {point.name}
                </p>
                <p className="text-ink-muted mt-1">{point.city}</p>
                {point.note && (
                  <p className="text-sm text-ink-muted mt-2">{point.note}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 max-w-2xl bg-surface border border-border-hairline rounded-xl p-6 text-ink-muted leading-relaxed">
            {content.emptyNote}
          </p>
        )}

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg shadow-md transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>{content.cta}</span>
        </a>
      </div>
    </section>
  );
}

export function RecipesSection({
  content,
}: {
  content: SiteContent['recipesSection'];
}) {
  return (
    <section
      id="recipes"
      className="py-20 sm:py-24 border-t border-border-hairline bg-surface"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold text-brand mb-3">{content.kicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
          {content.heading}
        </h2>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed mt-3 max-w-2xl">
          {content.description}
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.items.map((recipe) => (
            <article
              key={recipe.title}
              className="flex flex-col bg-canvas border border-border-hairline rounded-xl p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-extrabold text-brand leading-snug">
                {recipe.title}
              </h3>
              <p className="text-ink-muted leading-relaxed mt-2">
                {recipe.intro}
              </p>
              <ol className="mt-4 space-y-3 list-decimal ps-5 text-ink leading-relaxed">
                {recipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="mt-5 pt-4 border-t border-border-hairline text-sm text-ink-muted leading-relaxed">
                {recipe.tip}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ content }: { content: SiteContent['faqSection'] }) {
  return (
    <section
      id="faq"
      className="py-20 sm:py-24 border-t border-border-hairline bg-canvas"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold text-brand mb-3">{content.kicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
          {content.heading}
        </h2>

        <div className="mt-10 space-y-4">
          {content.items.map((item) => (
            <details
              key={item.question}
              className="group bg-surface border border-border-hairline rounded-xl px-6 py-5"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-bold text-ink text-lg leading-snug [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="w-5 h-5 text-brand shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-ink-muted leading-relaxed mt-3">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
