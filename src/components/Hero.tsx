import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectItem } from '../data/portfolioData';

interface HeroProps {
  onSelectProject?: (project: ProjectItem) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const { language, setLanguage } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];

  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const showcaseProjects = content.projects.slice(0, 4);
  const currentProject = showcaseProjects[activeIndex] || content.projects[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${content.personal.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 pb-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              {content.personal.location}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{content.personal.profession}</span>
          </div>

          <div
            role="group"
            aria-label={content.nav.languageLabel}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
          >
            <Globe className="ml-2 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('sr')}
              aria-pressed={language === 'sr'}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                language === 'sr'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              SR · Srpski
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                language === 'en'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              EN · English
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {content.personal.heroHeading}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {content.personal.heroSubheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm hover:bg-[#1D4ED8] transition-colors"
              >
                <span>{content.personal.viewProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>{content.personal.contactMe}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <a
                href={content.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                <Github className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={content.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                <Linkedin className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">{content.personal.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{content.personal.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.10)] lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div
                role="tablist"
                aria-label="Showcase selector"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {showcaseProjects.map((project, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {project.title}
                    </button>
                  );
                })}
              </div>

              {onSelectProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(currentProject)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors"
                >
                  <span>{content.personal.openInteractive}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative flex-1 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
              <img
                src={currentProject.previewImage}
                alt={currentProject.previewAlt}
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-72 lg:h-80 transition-transform duration-300 hover:scale-[1.02]"
              />
              <div className="bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4 text-white sm:absolute sm:inset-x-0 sm:bottom-0">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-blue-200">{currentProject.status}</p>
                    <p className="text-base font-semibold text-white">{currentProject.title}</p>
                  </div>
                  <p className="text-xs text-slate-200">
                    {currentProject.technologies.slice(0, 3).join(' · ')}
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
