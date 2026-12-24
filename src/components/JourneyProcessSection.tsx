import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Factory,
  Milk,
  PackageCheck,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { IMAGES } from '../data/company';
import { ResilientImage } from './ResilientImage';

interface JourneyProcessSectionProps {
  language: 'ar' | 'en';
}

export function JourneyProcessSection({ language }: JourneyProcessSectionProps) {
  const isAr = language === 'ar';
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const steps = [
    {
      id: 'farm',
      stepNum: '01',
      title: isAr ? 'مزرعة الأبقار وحلب الحليب' : 'Dairy Farm & Milking',
      subtitle: isAr ? 'حليب طازج 100%' : '100% Fresh Milk',
      description: isAr
        ? 'تبدأ العملية في مزارعنا النموذجية بدورا، حيث يُحلب الحليب البقري الطازج يومياً تحت رعاية بيطرية كاملة وضمن شروط صحية صارمة.'
        : 'The process starts at our model dairy farm in Dura, where fresh cow milk is collected daily under strict hygienic conditions.',
      image: IMAGES.farmFields,
      icon: Milk,
      badge: isAr ? 'المصدر الأساسي' : 'Primary Source',
      metrics: [
        { label: isAr ? 'درجة الحرارة' : 'Temperature', val: '4°C' },
        { label: isAr ? 'النقاء' : 'Purity', val: '100%' },
        { label: isAr ? 'المصدر' : 'Origin', val: isAr ? 'دورا، الخليل' : 'Dura, Hebron' },
      ],
    },
    {
      id: 'testing',
      stepNum: '02',
      title: isAr ? 'الفحص المخبري الدقيق' : 'Laboratory Quality Testing',
      subtitle: isAr ? 'فحص النقاء والبسترة' : 'Purity & Safety Check',
      description: isAr
        ? 'يخضع الحليب لاختبارات مخبرية دقيقة في مختبراتنا للتأكد من خلوه تماماً من أي شوائب ومطابقته لمعايير السلامة الغذائية العالمية.'
        : 'Milk undergoes precise laboratory testing to ensure complete purity and compliance with international food safety standards.',
      image: IMAGES.labTesting,
      icon: ShieldCheck,
      badge: isAr ? 'مختبر الجودة' : 'Quality Lab',
      metrics: [
        { label: isAr ? 'فحص الكثافة' : 'Density Test', val: '1.032 SG' },
        { label: isAr ? 'خلو من الشوائب' : 'Impurities', val: '0%' },
        { label: isAr ? 'معيار البكتيريا' : 'Microbial', val: isAr ? 'معقم بالكامل' : 'Sterile' },
      ],
    },
    {
      id: 'factory',
      stepNum: '03',
      title: isAr ? 'البسترة والتصنيع في مصنع دورا' : 'Dura Plant Processing',
      subtitle: isAr ? 'أحواض البسترة الفولاذية' : 'Stainless Steel Vats',
      description: isAr
        ? 'يُعالج الحليب في خطوط الإنتاج الحديثة المصنوعة من الستانلس ستيل الصحي، ويُمزج بالماء والملح والمنفحة الطبيعية بنسب مدروسة.'
        : 'Milk is processed in modern sanitary stainless steel lines, blended with pure water, salt, and natural rennet.',
      image: IMAGES.factoryInterior,
      icon: Factory,
      badge: isAr ? 'مجمع المصنع' : 'Manufacturing Plant',
      metrics: [
        { label: isAr ? 'حرارة البسترة' : 'Pasteurization', val: '72°C' },
        { label: isAr ? 'المدة' : 'Duration', val: '15 Sec' },
        { label: isAr ? 'التعقيم' : 'Sanitation', val: 'CIP Auto' },
      ],
    },
    {
      id: 'boiling',
      stepNum: '04',
      title: isAr ? 'الغليان والتشكيل (جبنة ع الأصول)' : 'Boiling & Forming',
      subtitle: isAr ? 'قوالب متماسكة بدسم 24%' : '24% Fat Consistency',
      description: isAr
        ? 'تُغلى الجبنة وتُقطع إلى قوالب بيضاء ناصعة تمنح المطّة الأصيلة المتوازنة عند التسخين في صواني الكنافة والحلويات.'
        : 'Cheese is boiled and shaped into firm white blocks delivering authentic elastic stretch when heated in kunafa trays.',
      image: IMAGES.cheeseBlocks,
      icon: Sparkles,
      badge: isAr ? 'صنعة تقليدية' : 'Traditional Craft',
      metrics: [
        { label: isAr ? 'نسبة الدسم' : 'Fat Content', val: '24%' },
        { label: isAr ? 'الوزن المصفى' : 'Drained Wt', val: '11 kg' },
        { label: isAr ? 'القوام' : 'Texture', val: isAr ? 'مطاطي متماسك' : 'Elastic & Firm' },
      ],
    },
    {
      id: 'delivery',
      stepNum: '05',
      title: isAr ? 'التعبئة وإرسال الطلب للمشتري' : 'Packaging & Delivery',
      subtitle: isAr ? 'عبوات 20 كغم للموزعين والكنافة' : '20kg Packs for Distribution',
      description: isAr
        ? 'تُعبأ في عبوات محكمة مع المحلول الملحي الحافظ بصلاحية تصل لعام كامل، وتُرسل مباشرة للتجار ومحلات الكنافة والمستهلكين.'
        : 'Packed securely with preserving brine (1-year shelf life) and delivered directly to wholesalers, sweet shops, and buyers.',
      image: IMAGES.heroKunafa,
      icon: PackageCheck,
      badge: isAr ? 'وصول المنتج' : 'Final Delivery',
      metrics: [
        { label: isAr ? 'الوزن الصافي' : 'Net Weight', val: '20 kg' },
        { label: isAr ? 'الصلاحية' : 'Shelf Life', val: isAr ? '12 شهراً' : '12 Months' },
        { label: isAr ? 'التوصيل' : 'Delivery', val: isAr ? 'سريع ومضمون' : 'Fast & Secure' },
      ],
    },
  ];

  // Auto-play effect
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying, steps.length]);

  const current = steps[activeStep];
  const CurrentIcon = current.icon;

  return (
    <section className="py-20 sm:py-24 border-t border-border-hairline bg-surface overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-brand mb-3">
              {isAr ? 'خطوات الإنتاج التفاعلية' : 'Interactive Production Journey'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight max-w-xl">
              {isAr ? 'رحلة تحويل الحليب الطازج إلى أطيب جبنة بيضاء' : 'From Fresh Milk to Finest Cheese'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-surface border border-border-hairline text-ink hover:bg-surface-tint transition-colors self-start"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-brand" />
                <span>{isAr ? 'إيقاف مؤقت للعرض' : 'Pause Auto-Play'}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-brand" />
                <span>{isAr ? 'تشغيل العرض التلقائي' : 'Start Auto-Play'}</span>
              </>
            )}
          </button>
        </div>

        {/* Step Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-4 mb-10">
          {steps.map((st, idx) => {
            const isActive = activeStep === idx;
            const Icon = st.icon;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  setIsPlaying(false);
                }}
                className={`p-4 rounded-xl border text-start transition-all flex flex-col justify-between gap-3 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isActive
                    ? 'bg-brand text-white border-brand shadow-md scale-[1.02]'
                    : 'bg-canvas text-ink border-border-hairline hover:border-brand/50 hover:bg-surface-tint'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-bold tabular-nums px-2 py-0.5 rounded ${
                      isActive ? 'bg-white/20 text-white' : 'bg-surface-tint text-brand'
                    }`}
                  >
                    {st.stepNum}
                  </span>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-brand'}`} />
                </div>
                <div>
                  <p className={`text-xs font-semibold truncate ${isActive ? 'text-emerald-100' : 'text-ink-muted'}`}>
                    {st.subtitle}
                  </p>
                  <p className={`text-sm font-bold truncate mt-0.5 ${isActive ? 'text-white' : 'text-ink'}`}>
                    {st.title}
                  </p>
                </div>
                {isActive && isPlaying && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-400 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Cinematic Card with Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-canvas border border-border-hairline rounded-2xl p-6 sm:p-10 shadow-sm transition-all duration-500">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-brand-soft text-brand text-xs font-semibold">
              <CurrentIcon className="w-4 h-4" />
              <span>{current.badge}</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-bold text-brand tabular-nums">
                {current.stepNum} / 05
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                {current.title}
              </h3>
              <p className="text-base text-ink-muted leading-relaxed">
                {current.description}
              </p>
            </div>

            {/* Interactive Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {current.metrics.map((m) => (
                <div key={m.label} className="p-3 rounded-lg bg-surface border border-border-hairline">
                  <p className="text-xs text-ink-muted mb-1">{m.label}</p>
                  <p className="text-sm font-bold text-brand tabular-nums">{m.val}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
                  setIsPlaying(false);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg transition-colors"
              >
                <span>{isAr ? 'الخطوة التالية ←' : 'Next Step →'}</span>
              </button>
              <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? 'مواصفات جودة معتمدة' : 'Verified Quality Standard'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-surface-tint shadow-md group">
              <ResilientImage
                key={current.image}
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-all duration-700 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="px-2.5 py-1 rounded bg-amber-400 text-ink text-xs font-bold mb-1.5 inline-block">
                    {current.stepNum}
                  </span>
                  <p className="text-white text-base font-semibold drop-shadow-md">
                    {current.title} — شركة الحلا الزراعية (دورا، الخليل)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
