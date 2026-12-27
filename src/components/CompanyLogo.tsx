import { IMAGES } from '../data/company';

interface CompanyLogoProps {
  className?: string;
}

export function CompanyLogo({ className = 'w-10 h-10' }: CompanyLogoProps) {
  return (
    <div
      className={`relative rounded-full overflow-hidden border-2 border-brand shadow-sm bg-white shrink-0 flex items-center justify-center ring-2 ring-amber-500/20 ${className}`}
      title="شركة الحلا الزراعية"
    >
      <img
        src={IMAGES.heroKunafa}
        alt="شعار شركة الحلا الزراعية - كنافة بالجبنة"
        className="w-full h-full object-cover transform scale-125 hover:scale-135 transition-transform duration-300"
      />
    </div>
  );
}
