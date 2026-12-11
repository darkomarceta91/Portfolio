import { useEffect, useState } from 'react';
import { ExternalLink, Github, Image as ImageIcon, MonitorPlay, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialMode?: 'preview' | 'interactive';
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialMode = 'preview',
  onClose,
}: ProjectModalProps) {
  const { language } = useLanguage();
  const copy = PORTFOLIO_CONTENT[language].projectsSection;
  const [viewMode, setViewMode] = useState<'preview' | 'interactive'>(initialMode);

  useEffect(() => {
    setViewMode(initialMode);
  }, [project?.id, initialMode]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">{project.status}</p>
            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'preview'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.showcaseTab}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'interactive'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MonitorPlay className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>{copy.interactiveTab}</span>
            </button>
          </div>
        </div>

        <div className="mt-4">
          <ProjectVisual project={project} mode={viewMode} compact />
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600">
          <div>
            <h4 className="text-base font-semibold text-slate-900">{copy.overviewHeading}</h4>
            <p className="mt-2">{project.description}</p>
            <p className="mt-2 text-slate-500">{project.problemSolved}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 md:grid-cols-2">
            <div>
              <h4 className="text-base font-semibold text-slate-900">
                {copy.architectureHeading}
              </h4>
              <ul className="mt-3 space-y-2.5 text-slate-600">
                {project.architectureHighlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-slate-900">
                {copy.featuresHeading}
              </h4>
              <ul className="mt-3 space-y-2.5 text-slate-600">
                {project.implementedFeatures.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h4 className="text-xs font-semibold text-slate-500">{copy.technologiesHeading}</h4>
            <p className="mt-1.5 text-sm font-medium text-slate-800">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {copy.close}
          </button>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>{copy.liveDemo}</span>
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>{copy.viewOnGithub}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
