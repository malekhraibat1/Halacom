import { Quote } from 'lucide-react';
import type { SiteContent } from '../data/translations';

interface TestimonialsSectionProps {
  content: SiteContent['testimonialsSection'];
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  return (
    <section className="py-20 sm:py-24 border-t border-border-hairline bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-brand mb-3">
            {content.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
            {content.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.reviews.map((rev) => (
            <div
              key={rev.author}
              className="bg-canvas border border-border-hairline rounded-2xl p-8 flex flex-col justify-between shadow-xs relative"
            >
              <Quote className="w-8 h-8 text-brand/20 mb-4" />
              <p className="text-sm sm:text-base text-ink leading-relaxed mb-6 italic">
                "{rev.quote}"
              </p>
              <div className="pt-4 border-t border-border-hairline">
                <p className="text-base font-semibold text-ink">
                  {rev.author}
                </p>
                <p className="text-xs text-brand font-medium mt-0.5">
                  {rev.role} · {rev.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
