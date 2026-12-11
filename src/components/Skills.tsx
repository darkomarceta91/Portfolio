import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === selectedGroup);

  return (
    <section id="skills" className="border-b border-slate-200/80 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">Skills &amp; Craft</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Technologies and creative tools used across my web applications, GIS solutions, and
              cross-platform projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedGroup === 'all'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:bg-white hover:text-slate-900'
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.title}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.title}
                onClick={() => setSelectedGroup(group.title)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedGroup === group.title
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 transition-colors hover:border-slate-300"
            >
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                {group.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{group.description}</p>

              <ul className="mt-6 divide-y divide-slate-200/80 border-t border-slate-200">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-800"
                  >
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
