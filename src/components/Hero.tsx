import { useEffect, useState } from 'react';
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
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectItem } from '../data/portfolioData';
import { HeroEnter } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface HeroProps {
  onSelectProject?: (project: ProjectItem) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const { language, setLanguage } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];

  const [activeIndex, setActiveIndex] = useState(0);
  const [expertiseIndex, setExpertiseIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const expertiseHighlights =
    language === 'sr'
      ? [
          'React & TypeScript · Modularna arhitektura',
          'Web GIS · MapLibre GL & Turf.js analize',
          'Android & Mobile · Kotlin & Jetpack Compose',
          'PWA & Firebase · Real-time sinhronizacija',
          'UI/UX · Čist i responzivan interfejs',
        ]
      : [
          'React & TypeScript · Modular Architecture',
          'Web GIS · MapLibre GL & Turf.js Analytics',
          'Android & Mobile · Kotlin & Jetpack Compose',
          'PWA & Firebase · Real-Time Sync',
          'UI/UX · Crisp Responsive Interfaces',
        ];

  const expertiseTicker = [
    'React',
    'TypeScript',
    'Web GIS',
    'MapLibre GL',
    'Turf.js',
    'Tailwind CSS',
    'Kotlin',
    'Firebase',
    'PWA',
    'GeoJSON',
  ];

  const showcaseProjects = content.projects.slice(0, 4);
  const currentProject = showcaseProjects[activeIndex] || content.projects[0];

  useEffect(() => {
    const expertiseTimer = window.setInterval(() => {
      setExpertiseIndex((prev) => (prev + 1) % expertiseHighlights.length);
    }, 2800);
    return () => window.clearInterval(expertiseTimer);
  }, [expertiseHighlights.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseProjects.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, showcaseProjects.length]);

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
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9] py-8 sm:py-16 lg:py-20"
    >
      {/* Subtle animated geodetic contour backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.svg
          viewBox="0 0 1200 600"
          className="h-full w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M -60 440 C 220 310, 480 500, 780 340 C 980 230, 1120 260, 1260 180"
            fill="none"
            stroke="rgba(37, 99, 235, 0.08)"
            strokeWidth="1.5"
          />
          <path
            d="M -40 490 C 260 360, 520 540, 820 390 C 1020 290, 1140 310, 1280 240"
            fill="none"
            stroke="rgba(100, 116, 139, 0.08)"
            strokeWidth="1.2"
          />
          <circle
            cx="1020"
            cy="120"
            r="160"
            fill="none"
            stroke="rgba(37, 99, 235, 0.06)"
            strokeWidth="1"
          />
          <circle
            cx="1020"
            cy="120"
            r="220"
            fill="none"
            stroke="rgba(100, 116, 139, 0.05)"
            strokeWidth="1"
          />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <HeroEnter
          delay={0.02}
          y={12}
          className="mb-7 flex flex-col items-start gap-3 border-b border-slate-200/70 pb-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:pb-5"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2563EB] sm:h-4 sm:w-4" aria-hidden="true" />
              {content.personal.location}
            </span>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
              ·
            </span>
            <span className="text-slate-600">{content.personal.profession}</span>
          </div>

          <div
            role="group"
            aria-label={content.nav.languageLabel}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
          >
            <Globe className="ml-1.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('sr')}
              aria-pressed={language === 'sr'}
              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:px-3 ${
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
              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:px-3 ${
                language === 'en'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              EN · English
            </button>
          </div>
        </HeroEnter>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <HeroEnter delay={0.05} y={16} className="mb-6 sm:mb-7">
              <div className="relative w-full max-w-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#2563EB]/20 via-[#38BDF8]/25 to-[#6366F1]/20 opacity-80 blur-lg"
                />

                <div className="hero-glow-border relative rounded-2xl bg-slate-200/80 shadow-[0_14px_38px_-12px_rgba(37,99,235,0.25)]">
                  <div className="relative z-10 overflow-hidden rounded-[14px] bg-white/95 backdrop-blur-xs">
                    <div className="flex items-center gap-4 p-3 sm:gap-5 sm:p-3.5">
                      <div className="hero-portrait-ring relative shrink-0 rounded-xl bg-slate-800 shadow-[0_0_24px_-4px_rgba(37,99,235,0.45)]">
                        <div className="relative z-10 h-28 w-24 overflow-hidden rounded-[10px] bg-[#1E242B] sm:h-40 sm:w-32">
                          <img
                            src={`${import.meta.env.BASE_URL}assets/aistudio/Polished_Navy_Suit_Portrait_6d38caf8.png`}
                            alt={content.personal.name}
                            className="h-full w-full object-cover object-[50%_15%]"
                            loading="eager"
                          />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-xl">
                          {content.personal.name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#2563EB] sm:text-sm">
                          {language === 'sr'
                            ? 'Frontend Developer · Dipl. inž. geodezije'
                            : 'Frontend Developer · Geodesy Graduate'}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                          <span className="truncate">{content.personal.location}</span>
                        </p>

                        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-blue-100/90 bg-blue-50/70 px-2.5 py-1.5 sm:mt-3">
                          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
                          </span>
                          <div className="min-w-0 flex-1 overflow-hidden">
                            <AnimatePresence mode="wait">
                              <motion.p
                                key={expertiseHighlights[expertiseIndex]}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                                className="truncate font-mono text-[11px] font-medium text-slate-800 sm:text-xs"
                              >
                                {expertiseHighlights[expertiseIndex]}
                              </motion.p>
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="marquee-wrapper relative border-t border-slate-100 bg-slate-50/85 py-1.5 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-slate-50 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-slate-50 to-transparent"
                      />
                      <div className="animate-marquee-fast items-center">
                        {[0, 1].map((dup) => (
                          <div key={dup} className="flex shrink-0 items-center">
                            {expertiseTicker.map((skill) => (
                              <span
                                key={`${dup}-${skill}`}
                                className="inline-flex items-center gap-2 px-2.5 font-mono text-[10.5px] font-medium tracking-wide text-slate-600 whitespace-nowrap"
                              >
                                <span className="h-1 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                                {skill}
                              </span>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </HeroEnter>

            <HeroEnter delay={0.08} y={20}>
              <h1 className="max-w-xl text-[2rem] font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {content.personal.heroHeading}
              </h1>
            </HeroEnter>

            <HeroEnter delay={0.16} y={18}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
                {content.personal.heroSubheading}
              </p>
            </HeroEnter>

            <HeroEnter delay={0.24} y={16} className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm hover:bg-[#1D4ED8] transition-colors sm:w-auto"
              >
                <span>{content.personal.viewProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:border-slate-400 hover:bg-slate-50 transition-colors sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>{content.personal.contactMe}</span>
              </motion.a>
            </HeroEnter>

            <HeroEnter
              delay={0.32}
              y={14}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-600 sm:mt-8 sm:pt-6"
            >
              <a
                href={content.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 font-medium text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                <Github className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={content.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 font-medium text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                <Linkedin className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">{content.personal.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span className="break-all">{content.personal.email}</span>
                  </>
                )}
              </button>
            </HeroEnter>
          </div>

          <HeroEnter delay={0.18} y={24} className="lg:col-span-6 flex">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_14px_36px_-12px_rgba(15,23,42,0.12)] sm:p-4"
            >
              <div className="flex flex-col gap-2.5 pb-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div
                  role="tablist"
                  aria-label="Showcase selector"
                  className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 sm:flex sm:flex-wrap sm:items-center"
                >
                  {showcaseProjects.map((project, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setActiveIndex(index);
                          setIsPaused(true);
                        }}
                        className={`min-h-[34px] rounded-md px-2.5 py-1.5 text-xs font-medium truncate transition-colors sm:px-3 ${
                          isActive
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {project.title.replace(' — Web sajt', '').replace(' — Salon Website', '')}
                      </button>
                    );
                  })}
                </div>

                {onSelectProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentProject)}
                    className="inline-flex min-h-[34px] items-center gap-1 self-start text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors sm:self-auto"
                  >
                    <span>{content.projectsSection.projectDetails}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.id}
                    initial={{ opacity: 0, y: 8, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.99 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <ProjectVisual
                      project={currentProject}
                      compact
                      onImageClick={
                        onSelectProject ? () => onSelectProject(currentProject) : undefined
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                <span className="font-semibold text-slate-900">{currentProject.title}</span>
                <span className="text-slate-500">
                  {currentProject.technologies.slice(0, 3).join(' · ')}
                </span>
              </div>
            </div>
          </HeroEnter>
        </div>
      </div>
    </section>
  );
}
