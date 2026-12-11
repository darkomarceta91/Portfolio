import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language } = useLanguage();
  const copy = PORTFOLIO_CONTENT[language].projectsSection;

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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 sm:p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="no-scrollbar relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 sm:pb-5">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">{project.status}</p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={copy.close}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectVisual project={project} compact />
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

            <div className="mt-6 sm:mt-8 flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-end gap-3 border-t border-slate-200 pt-4 sm:pt-5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] w-full sm:w-auto rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {copy.close}
              </button>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <ExternalLink className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>{copy.liveDemo}</span>
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{copy.viewOnGithub}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
