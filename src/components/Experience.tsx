import { useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];
  const copy = content.experienceSection;

  const [filter, setFilter] = useState<'all' | 'experience' | 'education'>('all');

  const entries =
    filter === 'all'
      ? content.timeline
      : content.timeline.filter((item) => item.type === filter);

  return (
    <section id="experience" className="border-b border-slate-200/80 bg-[#F1F5F9] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          number="04"
          kicker={copy.kicker}
          heading={copy.heading}
          subtitle={copy.subtitle}
          rightSlot={
            <div
              role="tablist"
              aria-label={copy.heading}
              className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
            >
              {copy.filters.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    filter === tab.id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          }
        />

        <div
          className={`mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 ${
            entries.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {entries.map((entry, idx) => {
            const isLeadCard = entries.length > 2 && idx === 0;
            const isEducation = entry.type === 'education';
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <motion.article
                key={`${entry.period}-${entry.organization}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 2) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-7 transition-colors ${
                  isLeadCard
                    ? 'md:col-span-2 border-blue-200/80 bg-white shadow-[0_12px_32px_-14px_rgba(37,99,235,0.14)]'
                    : isEducation
                      ? 'border-slate-200/90 bg-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] hover:border-blue-200'
                      : 'border-slate-200/90 bg-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] hover:border-blue-200'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                        {entry.period}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-medium text-slate-500">
                        {isEducation ? copy.educationLabel : copy.experienceLabel}
                      </span>
                    </div>

                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isEducation
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-blue-50 text-[#2563EB]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-600">
                    {entry.organization}
                  </p>
                </div>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                  {entry.details}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
