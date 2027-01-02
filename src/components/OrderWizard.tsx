import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Beef,
  Check,
  ClipboardList,
  MapPin,
  MessageCircle,
  Milk,
  Minus,
  Package,
  Plus,
  Store,
  Truck,
  User,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import type { SiteContent } from '../data/translations';

export const OPEN_ORDER_EVENT = 'alhala:open-order';

export function openOrder(productId?: string) {
  window.dispatchEvent(
    new CustomEvent(OPEN_ORDER_EVENT, { detail: { productId } })
  );
  document
    .getElementById('order')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

interface Props {
  content: SiteContent['orderWizard'];
  products: SiteContent['productsSection']['items'];
  calvesName: string;
  calfMeatName: string;
}

const PRODUCT_ICONS = [Package, Package, Milk, Beef, Beef];

export function OrderWizard({ content, products, calvesName, calfMeatName }: Props) {
  const allProducts = useMemo(
    () => [
      ...products.map((p) => ({ id: p.id, name: p.name, unit: p.unit })),
      { id: 'calves', name: calvesName, unit: content.kgUnit },
      { id: 'calf-meat', name: calfMeatName, unit: content.kgUnit },
    ],
    [products, calvesName, calfMeatName, content.kgUnit]
  );
  const [productId, setProductId] = useState(allProducts[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [orderType, setOrderType] = useState(content.orderTypes[0]);
  const [delivery, setDelivery] = useState(content.deliveryOptions[0]);
  const [city, setCity] = useState(content.cities[0]);
  const [customCity, setCustomCity] = useState('');
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  const product = allProducts.find((p) => p.id === productId) ?? allProducts[0];
  const isCalves = productId === 'calves' || productId === 'calf-meat';
  const quantityOptions =
    productId === 'calf-meat'
      ? [5, 10, 20, 50, 100]
      : isCalves
        ? [50, 100, 200, 300, 500]
        : [1, 2, 5, 10, 20];
  const step = productId === 'calf-meat' ? 5 : isCalves ? 10 : 1;
  const finalCity =
    city === content.otherCity ? customCity.trim() : city;

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ productId?: string }>).detail;
      if (detail?.productId && allProducts.some((p) => p.id === detail.productId)) {
        setProductId(detail.productId);
        setQuantity(detail.productId === 'calves' || detail.productId === 'calf-meat' ? 100 : 1);
      }
    };
    window.addEventListener(OPEN_ORDER_EVENT, handler);
    return () => window.removeEventListener(OPEN_ORDER_EVENT, handler);
  }, [allProducts]);

  const pickProduct = (id: string) => {
    setProductId(id);
    setQuantity(id === 'calves' || id === 'calf-meat' ? 100 : 1);
  };

  const send = () => {
    if (!name.trim()) {
      setError(content.errorName);
      return;
    }
    if (!finalCity) {
      setError(content.errorCity);
      return;
    }
    setError('');
    const lines = [
      content.messageTitle,
      '━━━━━━━━━━━━',
      `📦 *${content.productLabel}:* ${product.name}`,
      `🔢 *${content.quantityLabel}:* ${quantity} ${product.unit}`,
      `🏷️ *${content.orderTypeLabel}:* ${orderType}`,
      `🚚 *${content.deliveryLabel}:* ${delivery}`,
      `📍 *${content.cityLabel}:* ${finalCity}`,
      `👤 *${content.nameLabel}:* ${name.trim()}`,
    ];
    if (notes.trim()) lines.push(`📝 *${content.notesLabel}:* ${notes.trim()}`);
    lines.push('━━━━━━━━━━━━', content.messageClosing);
    window.open(
      `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noreferrer'
    );
  };

  const chip = (active: boolean) =>
    `inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
      active
        ? 'bg-brand text-white border-brand shadow-md'
        : 'bg-surface text-ink border-border-hairline hover:border-brand hover:text-brand'
    }`;

  const stepTitle = (n: number, label: string) => (
    <h3 className="flex items-center gap-2.5 font-display font-bold text-lg text-ink mb-3">
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-b from-[#e3c565] to-[#c9a227] text-[#0a3520] text-sm font-extrabold tabular-nums">
        {n}
      </span>
      {label}
    </h3>
  );

  return (
    <section
      id="order"
      ref={sectionRef}
      className="py-20 sm:py-24 border-t border-border-hairline bg-brand-soft/50 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold text-brand mb-3">{content.kicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight max-w-xl">
          {content.heading}
        </h2>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed mt-3 max-w-2xl">
          {content.description}
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 bg-surface border border-border-hairline rounded-2xl shadow-sm p-5 sm:p-8 space-y-8">
            {/* 1 product */}
            <div>
              {stepTitle(1, content.productLabel)}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {allProducts.map((p, i) => {
                  const Icon = PRODUCT_ICONS[i % PRODUCT_ICONS.length];
                  const active = p.id === productId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => pickProduct(p.id)}
                      className={`flex items-center gap-3 text-start px-4 py-3.5 rounded-xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        active
                          ? 'border-brand bg-brand-soft shadow-sm'
                          : 'border-border-hairline bg-canvas hover:border-brand/60'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${
                          active ? 'bg-brand text-white' : 'bg-brand-soft text-brand'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-semibold text-ink leading-snug flex-1">
                        {p.name}
                      </span>
                      {active && (
                        <Check className="w-5 h-5 text-brand shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2 quantity */}
            <div>
              {stepTitle(2, `${content.quantityLabel} (${product.unit})`)}
              <div className="flex flex-wrap items-center gap-2.5">
                {quantityOptions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    aria-pressed={quantity === q}
                    onClick={() => setQuantity(q)}
                    className={`${chip(quantity === q)} tabular-nums min-w-16`}
                  >
                    {q}
                  </button>
                ))}
                <span className="inline-flex items-center gap-1 ms-1 rounded-full border-2 border-border-hairline bg-canvas px-1.5 py-1">
                  <button
                    type="button"
                    aria-label="-"
                    onClick={() => setQuantity((v) => Math.max(step, v - step))}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-full text-brand hover:bg-brand-soft"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="min-w-12 text-center font-bold text-ink tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="+"
                    onClick={() => setQuantity((v) => v + step)}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-full text-brand hover:bg-brand-soft"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </span>
              </div>
            </div>

            {/* 3 type + delivery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                {stepTitle(3, content.orderTypeLabel)}
                <div className="flex flex-wrap gap-2.5">
                  {content.orderTypes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={orderType === t}
                      onClick={() => setOrderType(t)}
                      className={chip(orderType === t)}
                    >
                      <Store className="w-4 h-4" aria-hidden="true" />
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                {stepTitle(4, content.deliveryLabel)}
                <div className="flex flex-wrap gap-2.5">
                  {content.deliveryOptions.map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={delivery === d}
                      onClick={() => setDelivery(d)}
                      className={chip(delivery === d)}
                    >
                      <Truck className="w-4 h-4" aria-hidden="true" />
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 5 city */}
            <div>
              {stepTitle(5, content.cityLabel)}
              <div className="flex flex-wrap gap-2.5">
                {content.cities.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={city === c}
                    onClick={() => setCity(c)}
                    className={chip(city === c)}
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {c}
                  </button>
                ))}
              </div>
              {city === content.otherCity && (
                <input
                  value={customCity}
                  onChange={(e) => setCustomCity(e.target.value)}
                  placeholder={content.cityPlaceholder}
                  className="mt-3 w-full sm:max-w-sm px-4 py-3 rounded-lg border border-border-hairline bg-canvas text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-brand"
                />
              )}
            </div>

            {/* 6 name + notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="flex items-center gap-2 font-display font-bold text-lg text-ink mb-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-b from-[#e3c565] to-[#c9a227] text-[#0a3520] text-sm font-extrabold tabular-nums">
                    6
                  </span>
                  {content.nameLabel}
                </span>
                <span className="relative block">
                  <User className="w-5 h-5 text-ink-muted absolute top-1/2 -translate-y-1/2 start-3.5" aria-hidden="true" />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={content.namePlaceholder}
                    className="w-full ps-11 pe-4 py-3 rounded-lg border border-border-hairline bg-canvas text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-brand"
                  />
                </span>
              </label>
              <label className="block">
                <span className="block font-display font-bold text-lg text-ink mb-3">
                  {content.notesLabel}
                </span>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={content.notesPlaceholder}
                  className="w-full px-4 py-3 rounded-lg border border-border-hairline bg-canvas text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </label>
            </div>
          </div>

          {/* Live summary */}
          <aside className="bg-deep text-[#f7f1e3] rounded-2xl shadow-lg p-6 sm:p-7 lg:sticky lg:top-24">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold">
              <ClipboardList className="w-5 h-5 text-[#e3c565]" aria-hidden="true" />
              {content.summaryTitle}
            </h3>
            <dl className="mt-5 space-y-3.5 text-[0.95rem]">
              {[
                [content.productLabel, product.name],
                [content.quantityLabel, `${quantity} ${product.unit}`],
                [content.orderTypeLabel, orderType],
                [content.deliveryLabel, delivery],
                [content.cityLabel, finalCity || '—'],
                [content.nameLabel, name.trim() || '—'],
                ...(notes.trim()
                  ? [[content.notesLabel, notes.trim()] as [string, string]]
                  : []),
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-[#f7f1e3]/12 pb-3"
                >
                  <dt className="text-[#f7f1e3]/65 shrink-0">{label}</dt>
                  <dd className="font-semibold text-end leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
            {error && (
              <p role="alert" className="mt-4 text-sm font-semibold text-[#ffb4a2]">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={send}
              className="mt-6 inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 text-base font-bold text-[#0a3520] bg-gradient-to-b from-[#e3c565] to-[#c9a227] hover:brightness-110 rounded-full shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c9a227]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              {content.submitButton}
            </button>
            <a
              href={`https://wa.me/${COMPANY.primaryPhone.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block text-center text-sm text-[#f7f1e3]/75 hover:text-[#e3c565] underline underline-offset-4"
            >
              {content.directWhatsapp}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
