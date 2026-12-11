import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';

export function Footer() {
  const { language, setLanguage } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] py-7 sm:py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:px-6 text-sm text-slate-600 sm:flex-row sm:items-center">
        <p>
          {content.personal.name} · {content.personal.location}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-5">
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setLanguage('sr')}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                language === 'sr'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SR
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={`mailto:${content.personal.email}`}
            className="inline-flex min-h-[36px] items-center break-all hover:text-slate-900 transition-colors"
          >
            {content.personal.email}
          </a>
          <a
            href={content.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center hover:text-slate-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href={content.personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </a>
          <a href="#top" className="inline-flex min-h-[36px] items-center hover:text-slate-900 transition-colors">
            {content.contactSection.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
