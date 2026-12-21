import { useState } from 'react';
import { Check } from 'lucide-react';
import type { UseCaseId } from '../data/company';
import type { SiteContent } from '../data/translations';

interface QualitySectionProps {
  content: SiteContent['qualitySection'];
}

export function QualitySection({ content }: QualitySectionProps) {
  const [selectedUseCase, setSelectedUseCase] = useState<UseCaseId>('kunafa');
  const activeDetail =
    content.useCases.find((item) => item.id === selectedUseCase) ??
    content.useCases[0];

  return (
    <section
      id="quality"
      className="py-20 sm:py-24 border-t border-border-hairline bg-canvas"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Pillars */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-brand mb-3">
              {content.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight mb-10">
              {content.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {content.pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="pt-5 border-t border-border-hairline"
                >
                  <p className="text-sm font-semibold text-brand tabular-nums mb-2">
                    {pillar.number}
                  </p>
                  <h3 className="text-lg font-semibold text-ink mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Practical Use Cases Selector */}
          <div className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 sm:p-8">
            <p className="text-xs font-medium text-ink-muted mb-3">
              {content.useCasesLabel}
            </p>

            <div
              role="tablist"
              aria-label={content.useCasesAriaLabel}
              className="flex flex-wrap gap-1.5 p-1 bg-surface-tint rounded-lg mb-7"
            >
              {content.useCases.map((item) => {
                const isActive = item.id === selectedUseCase;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedUseCase(item.id)}
                    className={`flex-1 min-w-fit px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                      isActive
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel">
              <h3 className="text-xl font-semibold text-ink mb-3 leading-snug">
                {activeDetail.heading}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                {activeDetail.summary}
              </p>

              <ul className="space-y-3.5 border-t border-border-hairline pt-5">
                {activeDetail.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-ink leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-brand shrink-0 mt-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-border-hairline">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center w-full py-2.5 px-5 text-sm font-semibold text-brand bg-brand-soft hover:bg-brand hover:text-white rounded-md transition-colors"
                >
                  {content.inquireCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
