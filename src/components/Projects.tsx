import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];
  const copy = content.projectsSection;

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? content.projects
      : content.projects.filter((project) => project.category === activeCategory);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="projects" className="border-b border-slate-200/80 bg-[#F1F5F9] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          number="02"
          kicker={copy.kicker}
          heading={copy.heading}
          subtitle={copy.subtitle}
          rightSlot={
            <div
              role="tablist"
              aria-label={copy.heading}
              className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
            >
              {copy.filters.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8">
          {featuredProject && (
            <Reveal delay={0.05}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_34px_-14px_rgba(15,23,42,0.1)] transition-colors hover:border-blue-200 sm:p-6 lg:p-8"
              >
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#2563EB]">
                          {featuredProject.status}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredProject.subtitle}</span>
                      </div>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        {featuredProject.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-slate-600">
                        {featuredProject.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm text-slate-600">
                        {featuredProject.implementedFeatures.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 border-t border-slate-200 pt-4">
                        <p className="text-xs font-semibold text-slate-500">{copy.verifiedStack}</p>
                        <p className="mt-1.5 text-sm font-medium text-slate-800">
                          {featuredProject.technologies.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenProject(featuredProject)}
                        className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] transition-colors"
                      >
                        <span>{copy.projectDetails}</span>
                      </button>

                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
                      >
                        <Github className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        <span>{copy.githubLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <ProjectVisual
                      project={featuredProject}
                      onImageClick={() => onOpenProject(featuredProject)}
                    />
                  </div>
                </div>
              </motion.article>
            </Reveal>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {secondaryProjects.map((project, index) => {
              const isLastOdd =
                secondaryProjects.length % 2 === 1 && index === secondaryProjects.length - 1;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -3 }}
                  transition={{
                    duration: 0.48,
                    delay: (index % 2) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.07)] transition-shadow hover:shadow-[0_14px_30px_-12px_rgba(15,23,42,0.12)] ${
                    isLastOdd ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <ProjectVisual
                      project={project}
                      compact
                      onImageClick={() => onOpenProject(project)}
                    />

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#2563EB]">{project.status}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-xs font-medium text-slate-600">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex min-h-[44px] sm:min-h-[40px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
                      >
                        <span>{copy.projectDetails}</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 hover:text-[#2563EB] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.githubLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#2563EB] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.liveDemo}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
