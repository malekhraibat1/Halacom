import { useState } from 'react';
import { Calculator, ShoppingBag } from 'lucide-react';
import { COMPANY } from '../data/company';
import type { SiteContent } from '../data/translations';

interface WholesaleEstimatorSectionProps {
  content: SiteContent['estimatorSection'];
}

export function WholesaleEstimatorSection({
  content,
}: WholesaleEstimatorSectionProps) {
  const [traysPerDay, setTraysPerDay] = useState(25);

  // Estimation logic: 1 tray of kunafa takes approx 0.8 kg of drained cheese.
  // Weekly requirement = traysPerDay * 7 * 0.8 kg = total kg drained weight.
  // 1 commercial container = 11 kg drained weight.
  const totalDrainedKg = Math.round(traysPerDay * 7 * 0.8);
  const estimatedContainers = Math.max(1, Math.ceil(totalDrainedKg / 11));

  const whatsappUrl = `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
    `مرحباً شركة الحلا الزراعية،\nأرغب بطلب توريد أسبوعي مقدر بـ ${estimatedContainers} عبوات تجارية (إجمالي وزن مصفى ${totalDrainedKg} كغم) بناءً على إنتاج ${traysPerDay} صينية كنافة يومياً.\nيرجى تأكيد الترتيب.`
  )}`;

  return (
    <section className="py-20 sm:py-24 border-t border-border-hairline bg-canvas">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="bg-surface border border-border-hairline rounded-2xl p-8 sm:p-12 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="w-12 h-12 rounded-xl bg-brand-soft text-brand inline-flex items-center justify-center mb-4">
              <Calculator className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-brand mb-2">
              {content.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-3 leading-tight">
              {content.heading}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {content.description}
            </p>
          </div>

          <div className="space-y-8 bg-canvas border border-border-hairline rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <label htmlFor="trays-slider" className="text-base font-semibold text-ink">
                {content.sliderLabel}
              </label>
              <span className="text-xl font-bold text-brand tabular-nums bg-surface px-4 py-1.5 rounded-md border border-border-hairline shadow-xs inline-block text-center">
                {traysPerDay} {content.traysUnit}
              </span>
            </div>

            <input
              id="trays-slider"
              type="range"
              min="5"
              max="150"
              step="5"
              value={traysPerDay}
              onChange={(e) => setTraysPerDay(Number(e.target.value))}
              className="w-full accent-[#1b6b2f] h-2 bg-border-hairline rounded-lg cursor-pointer"
            />

            <div className="pt-6 border-t border-border-hairline flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-start">
                <p className="text-xs font-semibold text-ink-muted">
                  {content.resultTitle}
                </p>
                <p className="text-sm sm:text-base font-semibold text-ink leading-relaxed">
                  {content.resultDesc(estimatedContainers, totalDrainedKg)}
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg shadow-md transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{content.orderCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
