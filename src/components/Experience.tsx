import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';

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
    <section id="experience" className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">{copy.kicker}</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600">{copy.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={copy.heading}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start md:self-auto"
          >
            {copy.filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  filter === tab.id
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {entries.map((entry) => (
            <article
              key={`${entry.period}-${entry.organization}`}
              className="grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-slate-50/70 sm:p-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                  {entry.period}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {entry.type === 'education' ? copy.educationLabel : copy.experienceLabel}
                </p>
              </div>

              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    {entry.role}
                  </h3>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    {entry.organization}
                  </span>
                </div>

                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {entry.details}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
