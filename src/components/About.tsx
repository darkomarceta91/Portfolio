import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';

export function About() {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];

  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB]">{content.about.kicker}</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {content.about.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {content.about.lead}
            </p>

            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-slate-500">{content.about.locationLabel}</dt>
                <dd className="font-semibold text-slate-900">{content.personal.location}</dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-slate-500">{content.about.educationLabel}</dt>
                <dd className="font-semibold text-slate-900">
                  {content.about.educationValue}
                </dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-slate-500">{content.about.focusLabel}</dt>
                <dd className="font-semibold text-slate-900">
                  {content.about.focusValue}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:col-span-7 lg:pt-8">
            {content.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-2xl">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
