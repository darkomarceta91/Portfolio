import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB]">About</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From Geodesy to Creative Web Software
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {ABOUT_CONTENT.lead}
            </p>

            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-slate-500">Location</dt>
                <dd className="font-semibold text-slate-900">{PERSONAL_INFO.location}</dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-slate-500">Education</dt>
                <dd className="font-semibold text-slate-900">
                  B.Sc. in Geodesy · 240 ECTS
                </dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-slate-500">Focus</dt>
                <dd className="font-semibold text-slate-900">
                  Frontend · Web GIS · Practical Apps
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:col-span-7 lg:pt-8">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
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
