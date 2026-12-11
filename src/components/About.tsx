import { Briefcase, Compass, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function About() {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];

  const factCards = [
    {
      icon: GraduationCap,
      label: content.about.educationLabel,
      value: content.about.educationValue,
      meta: language === 'sr' ? 'Evropski univerzitet Brčko' : 'European University Brčko',
    },
    {
      icon: Compass,
      label: content.about.focusLabel,
      value: content.about.focusValue,
      meta: 'React · TypeScript · MapLibre · Turf.js',
    },
    {
      icon: MapPin,
      label: content.about.locationLabel,
      value: content.personal.location,
      meta: language === 'sr' ? 'Dostupan za saradnju' : 'Open for collaboration',
    },
  ];

  const storyTitles =
    language === 'sr'
      ? [
          'Geodezija i prostorno razmišljanje',
          'Praktično iskustvo u industriji',
          'Modularan kod i fokus na korisnika',
        ]
      : [
          'Geodesy & Spatial Thinking',
          'Hands-On Industry Experience',
          'Modular Code & User Clarity',
        ];

  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          number="01"
          kicker={content.about.kicker}
          heading={content.about.heading}
          subtitle={content.about.lead}
        />

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {factCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.06)] transition-colors hover:border-blue-200 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-500">
                      {card.label}
                    </span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="text-base font-bold leading-snug text-slate-900">
                      {card.value}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">{card.meta}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {content.about.paragraphs.map((paragraph, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -2 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.08)] transition-colors hover:border-blue-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                    {storyTitles[index]}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {paragraph}
                </p>

                {index === 1 && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>Freelance (2016–2026)</span>
                    <span aria-hidden="true">·</span>
                    <span>Planet Soft (2023)</span>
                    <span aria-hidden="true">·</span>
                    <span>Mania (2024)</span>
                    <span aria-hidden="true">·</span>
                    <span>Q-Design (2025)</span>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
