import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB]">Get in Touch</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Let&apos;s Work Together
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Available for opportunities in frontend development, GIS &amp; web mapping, IT
              support, technical consulting, and practical software projects.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-700">
              <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="sm:col-span-2 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <h3 className="text-base font-bold text-slate-900">Email</h3>
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-2 inline-block text-sm font-semibold text-slate-800 hover:text-[#2563EB] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] transition-colors"
                >
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <div className="flex items-center justify-between">
                <Github className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-slate-900">GitHub</h3>
                <p className="mt-1 text-sm text-slate-600">github.com/darkomarceta91</p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <div className="flex items-center justify-between">
                <Linkedin className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-slate-900">LinkedIn</h3>
                <p className="mt-1 text-sm text-slate-600">darko-marceta-9342b89b</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
