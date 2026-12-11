import { useLanguage } from '../context/LanguageContext';

const ITEMS_SR = [
  'Web aplikacije',
  'GIS & Kartografija',
  'React & TypeScript',
  'MapLibre & Turf.js',
  'Kotlin & Jetpack Compose',
  'Firebase',
  'Banja Luka',
];

const ITEMS_EN = [
  'Web Applications',
  'GIS & Mapping',
  'React & TypeScript',
  'MapLibre & Turf.js',
  'Kotlin & Jetpack Compose',
  'Firebase',
  'Banja Luka',
];

export function SectionMarquee() {
  const { language } = useLanguage();
  const items = language === 'sr' ? ITEMS_SR : ITEMS_EN;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden border-b border-slate-200/80 bg-white py-3.5 select-none"
    >
      <div className="animate-marquee items-center gap-8 text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span className={idx % 2 === 0 ? 'text-slate-800 font-semibold' : 'text-slate-500'}>
              {label}
            </span>
            <span className="text-[#2563EB]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
