import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-sm text-slate-600 sm:flex-row sm:items-center">
        <p>
          {PERSONAL_INFO.name} · {PERSONAL_INFO.location}
        </p>

        <div className="flex items-center gap-6">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-slate-900 transition-colors"
          >
            {PERSONAL_INFO.email}
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </a>
          <a href="#top" className="hover:text-slate-900 transition-colors">
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
