import { useState } from 'react';
import { Code2, Compass, Palette, Webhook } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const GROUP_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  gis: Compass,
  apis: Webhook,
  tools: Palette,
};

export function Skills() {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];
  const copy = content.skillsSection;

  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const visibleGroups =
    selectedGroupId === 'all'
      ? content.skillGroups
      : content.skillGroups.filter((g) => g.id === selectedGroupId);

  return (
    <section id="skills" className="border-b border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          number="03"
          kicker={copy.kicker}
          heading={copy.heading}
          subtitle={copy.subtitle}
          rightSlot={
            <div
              role="tablist"
              aria-label={copy.heading}
              className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedGroupId === 'all'}
                onClick={() => setSelectedGroupId('all')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedGroupId === 'all'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {copy.allTab}
              </button>
              {content.skillGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedGroupId === group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selectedGroupId === group.id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {group.title}
                </button>
              ))}
            </div>
          }
        />

        <div
          className={`mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 ${
            visibleGroups.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 sm:p-7 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.06)] transition-colors hover:border-blue-200 hover:bg-white"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] font-semibold text-[#2563EB] tabular-nums">
                          0{idx + 1}
                        </span>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                          {group.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-x-6 border-t border-slate-200/90 pt-2 sm:grid-cols-2">
                  {group.items.map((item, itemIdx) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-2 border-b border-slate-200/70 py-2.5 text-sm font-medium text-slate-800"
                    >
                      <span>{item}</span>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {String(itemIdx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
