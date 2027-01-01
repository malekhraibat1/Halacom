import { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import type { SiteContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ProductsCatalogSectionProps {
  content: SiteContent['productsSection'];
}

export interface CartItem {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  image: string;
}

export function ProductsCatalogSection({
  content,
}: ProductsCatalogSectionProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const addToCart = (product: SiteContent['productsSection']['items'][0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          unit: product.unit,
          quantity: 1,
          image: product.image,
        },
      ];
    });

    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getWhatsAppCheckoutUrl = () => {
    const lines = [
      'مرحباً شركة الحلا الزراعية،',
      'أرغب بالاستفسار وطلب المنتجات التالية:',
      ...cart.map(
        (item) => `- ${item.name} | الكمية المطلوبة: ${item.quantity} ${item.unit}`
      ),
      'يرجى إفادتنا بتفاصيل التوصيل والتوفر.',
    ];
    return `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section id="products" className="py-20 sm:py-24 border-t border-border-hairline bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header with Cart Trigger */}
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

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg shadow-md transition-colors relative self-start"
            aria-label={content.viewCart}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>{content.viewCart}</span>
            {totalItemsCount > 0 && (
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-400 text-ink font-bold text-xs tabular-nums shadow-xs">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>

        {/* Products Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.items.map((product) => {
            const isJustAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                className="group flex flex-col bg-canvas border border-border-hairline rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/10] bg-surface-tint overflow-hidden">
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute top-3 start-3 px-3 py-1 rounded-md bg-brand text-white text-xs font-semibold shadow-xs">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-ink leading-snug mb-2">
                      {product.name}
                    </h3>
                    {product.weight && (
                      <p className="inline-block px-3 py-1 mb-3 rounded-full bg-brand-soft text-brand font-bold text-sm tabular-nums">
                        {product.weight}
                      </p>
                    )}
                    <p className="text-base text-ink-muted leading-relaxed mb-3">
                      {product.description}
                    </p>
                    <p className="text-sm font-medium text-amber-accent mb-6">
                      {content.priceNote}
                    </p>
                  </div>

                  <div className="mt-auto space-y-2.5">
                  <a
                    href={`https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
                      `${product.name} — ${content.orderWhatsapp}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-base font-semibold rounded-lg bg-brand text-white hover:bg-brand-hover transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>{content.orderWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className={`inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-all ${
                      isJustAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-surface text-brand border-2 border-brand hover:bg-brand-soft'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>تمت الإضافة للسلة</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>{content.addToCart}</span>
                      </>
                    )}
                  </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide-over Shopping Cart Drawer */}
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={content.cartTitle}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border-hairline flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand" />
                <h3 className="text-lg font-semibold text-ink">
                  {content.cartTitle}
                </h3>
                {totalItemsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-brand-soft text-brand text-xs font-bold tabular-nums">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label={content.closeCart}
                className="w-9 h-9 rounded-md inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-tint transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-border-hairline">
              {cart.length === 0 ? (
                <div className="py-16 text-center text-ink-muted">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-base">{content.emptyCart}</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="pt-4 first:pt-0 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-md object-cover bg-surface-tint shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-ink truncate mb-1">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="تقليل الكمية"
                          className="w-7 h-7 rounded border border-border-hairline bg-surface flex items-center justify-center text-ink hover:bg-surface-tint transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-semibold tabular-nums w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="زيادة الكمية"
                          className="w-7 h-7 rounded border border-border-hairline bg-surface flex items-center justify-center text-ink hover:bg-surface-tint transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs text-ink-muted ms-1">
                          {item.unit}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="حذف المنتج"
                      className="text-ink-muted hover:text-red-600 transition-colors p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer WhatsApp Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-border-hairline bg-canvas space-y-4">
                <a
                  href={getWhatsAppCheckoutUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg shadow-md transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{content.checkoutWhatsapp}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
