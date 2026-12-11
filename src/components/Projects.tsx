import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Image as ImageIcon, MonitorPlay } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'gis', label: 'GIS & Mapping' },
  { id: 'web-mobile', label: 'Web & Mobile Apps' },
  { id: 'utilities', label: 'Utilities' },
];

interface ProjectsProps {
  onOpenProject: (project: ProjectItem, mode?: 'preview' | 'interactive') => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [cardModes, setCardModes] = useState<Record<string, 'preview' | 'interactive'>>({});

  const getCardMode = (id: string) => cardModes[id] || 'preview';

  const setCardMode = (id: string, mode: 'preview' | 'interactive') => {
    setCardModes((prev) => ({ ...prev, [id]: mode }));
  };

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="projects" className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Selected Work</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Explore visual showcases of my web applications and mobile services—or switch any
              card to an interactive preview directly in the browser.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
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
        </div>

        <div className="mt-12 space-y-8">
          {featuredProject && (
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.08)] sm:p-8">
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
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
                      <p className="text-xs font-semibold text-slate-500">Verified Stack</p>
                      <p className="mt-1.5 text-sm font-medium text-slate-800">
                        {featuredProject.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProject(featuredProject, getCardMode(featuredProject.id))}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] transition-colors"
                    >
                      <span>Project Details</span>
                    </button>

                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
                    >
                      <Github className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                      <button
                        type="button"
                        onClick={() => setCardMode(featuredProject.id, 'preview')}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          getCardMode(featuredProject.id) === 'preview'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Showcase View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCardMode(featuredProject.id, 'interactive')}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          getCardMode(featuredProject.id) === 'interactive'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <MonitorPlay className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>Interactive Demo</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex-1">
                    <ProjectVisual
                      project={featuredProject}
                      mode={getCardMode(featuredProject.id)}
                      onImageClick={() => onOpenProject(featuredProject, 'preview')}
                    />
                  </div>
                </div>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {secondaryProjects.map((project) => {
              const mode = getCardMode(project.id);
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.07)] transition-shadow hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.12)]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                        <button
                          type="button"
                          onClick={() => setCardMode(project.id, 'preview')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            mode === 'preview'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Showcase</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCardMode(project.id, 'interactive')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            mode === 'interactive'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <MonitorPlay className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                          <span>Interactive Demo</span>
                        </button>
                      </div>
                    </div>

                    <ProjectVisual
                      project={project}
                      mode={mode}
                      compact
                      onImageClick={() => onOpenProject(project, 'preview')}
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

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project, mode)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
                      >
                        <span>Project Details</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 hover:text-[#2563EB] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#2563EB] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
