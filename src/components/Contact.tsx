import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const { language } = useLanguage();
  const content = PORTFOLIO_CONTENT[language];
  const copy = content.contactSection;

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${content.personal.email}`;
    }
  };

  return (
    <section id="contact" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          number="05"
          kicker={copy.kicker}
          heading={copy.heading}
          subtitle={copy.subtitle}
        />

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="flex flex-col justify-between rounded-2xl bg-[#0F172A] p-6 text-white shadow-[0_16px_40px_-16px_rgba(15,23,42,0.35)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                <MapPin className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span>{content.personal.location}</span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {content.personal.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-slate-300">
                {content.personal.profession}
              </p>

              <p className="mt-5 border-t border-slate-800 pt-5 text-sm leading-relaxed text-slate-300">
                {copy.subtitle}
              </p>
            </div>

            <div className="mt-7">
              <a
                href={`mailto:${content.personal.email}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] transition-colors sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.sendEmail}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="sm:col-span-2 flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.06)] sm:p-7 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{copy.emailLabel}</h3>
                </div>
                <a
                  href={`mailto:${content.personal.email}`}
                  className="mt-3 inline-block break-all text-base font-semibold text-slate-900 hover:text-[#2563EB] transition-colors"
                >
                  {content.personal.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${content.personal.email}`}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] transition-colors"
                >
                  {copy.sendEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      <span>{copy.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <motion.a
              href={content.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 sm:p-6 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.06)] transition-colors hover:border-blue-200 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-slate-900">GitHub</h3>
                <p className="mt-1 text-sm text-slate-600">github.com/darkomarceta91</p>
              </div>
            </motion.a>

            <motion.a
              href={content.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 sm:p-6 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.06)] transition-colors hover:border-blue-200 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-slate-900">LinkedIn</h3>
                <p className="mt-1 text-sm text-slate-600">darko-marceta-9342b89b</p>
              </div>
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
