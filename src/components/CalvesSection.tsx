import {
  ArrowDown,
  Beef,
  Check,
  Eye,
  HeartHandshake,
  Leaf,
  MessageCircle,
  MapPin,
  Milk,
  Scale,
  Sprout,
} from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { openOrder } from './OrderWizard';

const FEATURE_ICONS = [Leaf, Beef, Scale];
const OFFER_ICONS = [Beef, Scale];
const FARM_ICONS = [Milk, Beef, HeartHandshake];

export function CalvesSection({
  content,
}: {
  content: SiteContent['calvesSection'];
}) {
  return (
    <>
      {/* Farm showcase: cattle & calves */}
      <section id="farm" className="relative overflow-hidden bg-canvas text-ink">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <p className="eyebrow mb-4 flex items-center gap-3">
            <span className="gold-rule inline-block" aria-hidden="true" />
            <Sprout className="w-4 h-4" aria-hidden="true" />
            <span>{content.farm.kicker}</span>
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight max-w-2xl">
            {content.farm.heading}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-muted max-w-2xl">
            {content.farm.description}
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.farm.steps.map((step, i) => {
              const Icon = FARM_ICONS[i % FARM_ICONS.length];
              return (
                <article
                  key={step.title}
                  className="rounded-2xl p-6 sm:p-7 bg-surface border border-border-hairline shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-soft text-brand">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold mt-4 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-ink-muted leading-relaxed mt-2">
                    {step.detail}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-3.5">
            <a
              href="#calves"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-[#0a3520] bg-gradient-to-b from-[#e3c565] to-[#c9a227] hover:brightness-110 rounded-full shadow-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c9a227]"
            >
              <ArrowDown className="w-5 h-5" aria-hidden="true" />
              <span>{content.farm.calvesLink}</span>
            </a>
            <button
              type="button"
              onClick={() => openOrder()}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-brand border-2 border-brand/40 hover:border-brand rounded-full whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>{content.farm.orderLink}</span>
            </button>
            <a
              href="https://www.google.com/maps?q=31.4286070,34.9356963"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-brand border-2 border-brand/40 hover:border-brand rounded-full whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <MapPin className="w-5 h-5" aria-hidden="true" />
              <span>{content.farm.mapLink}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Calves & calf meat offers */}
      <section id="calves" className="relative overflow-hidden bg-deep text-[#f7f1e3]">
        <div className="tatreez-divider" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <p className="eyebrow !text-[#e3c565] mb-4 flex items-center gap-3">
            <span className="gold-rule inline-block" aria-hidden="true" />
            <span>{content.kicker}</span>
          </p>
          <div className="flex flex-wrap items-start justify-between gap-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight max-w-2xl">
              {content.heading}
            </h2>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#e3c565]/60 text-[#e3c565] font-semibold text-sm whitespace-nowrap">
              <Scale className="w-4 h-4" aria-hidden="true" />
              {content.badge}
            </span>
          </div>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#f7f1e3]/85 max-w-2xl">
            {content.description}
          </p>

          {/* Two prominent offer cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.offers.map((offer, i) => {
              const Icon = OFFER_ICONS[i % OFFER_ICONS.length];
              return (
                <article
                  key={offer.id}
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#f7f1e3] to-[#efe3c8] text-[#0a3520] shadow-2xl border-2 border-[#e3c565]/70"
                >
                  <img
                    src={offer.image}
                    alt={offer.imageAlt}
                    loading="lazy"
                    className="w-full h-52 sm:h-60 object-cover"
                  />
                  <div className="relative p-7 sm:p-9">
                  <span className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-b from-[#14532d] to-[#0a3520] text-[#e3c565] shadow-lg">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </span>
                  <h3 className="relative font-display text-2xl sm:text-3xl font-bold mt-5 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="relative leading-relaxed mt-2.5 text-[#0a3520]/80">
                    {offer.detail}
                  </p>
                  <ul className="relative mt-5 space-y-2.5">
                    {offer.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 font-medium">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#14532d] text-[#e3c565] shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => openOrder(offer.id)}
                    className="relative mt-7 inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 text-base font-bold text-[#f7f1e3] bg-gradient-to-b from-[#14532d] to-[#0a3520] hover:brightness-125 rounded-full shadow-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532d]"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>{offer.cta}</span>
                  </button>
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold mt-14">{content.stepsTitle}</h3>
          <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.purchaseSteps.map((step, i) => (
              <li key={step.title} className="glass-card rounded-2xl p-6 sm:p-7 border border-[#e3c565]/35">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-b from-[#e3c565] to-[#c9a227] text-[#0a3520] font-bold text-lg">{i + 1}</span>
                <h4 className="font-display text-xl font-bold mt-4 leading-snug">{step.title}</h4>
                <p className="text-[#f7f1e3]/78 leading-relaxed mt-2">{step.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.features.map((feature, i) => {
              const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
              return (
                <article
                  key={feature.title}
                  className="glass-card rounded-2xl p-6 sm:p-7 border border-[#f7f1e3]/12"
                >
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-b from-[#e3c565] to-[#c9a227] text-[#0a3520]">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold mt-4 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-[#f7f1e3]/78 leading-relaxed mt-2">
                    {feature.detail}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <button
              type="button"
              onClick={() => openOrder('calves')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-[#0a3520] bg-gradient-to-b from-[#e3c565] to-[#c9a227] hover:brightness-110 rounded-full shadow-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c9a227]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>{content.cta}</span>
            </button>
            <p className="flex items-start gap-2 text-sm text-[#f7f1e3]/72 leading-relaxed max-w-md">
              <Eye className="w-4 h-4 mt-0.5 shrink-0 text-[#e3c565]" aria-hidden="true" />
              <span>{content.note}</span>
            </p>
          </div>
        </div>
        <div className="tatreez-divider" aria-hidden="true" />
      </section>
    </>
  );
}
