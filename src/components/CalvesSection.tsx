import { Beef, Eye, Leaf, MessageCircle, Scale } from 'lucide-react';
import { COMPANY } from '../data/company';
import type { SiteContent } from '../data/translations';

const FEATURE_ICONS = [Leaf, Beef, Scale];

export function CalvesSection({
  content,
}: {
  content: SiteContent['calvesSection'];
}) {
  const href = `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
    content.whatsappMessage
  )}`;
  return (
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
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-[#0a3520] bg-gradient-to-b from-[#e3c565] to-[#c9a227] hover:brightness-110 rounded-full shadow-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c9a227]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{content.cta}</span>
          </a>
          <p className="flex items-start gap-2 text-sm text-[#f7f1e3]/72 leading-relaxed max-w-md">
            <Eye className="w-4 h-4 mt-0.5 shrink-0 text-[#e3c565]" aria-hidden="true" />
            <span>{content.note}</span>
          </p>
        </div>
      </div>
      <div className="tatreez-divider" aria-hidden="true" />
    </section>
  );
}
