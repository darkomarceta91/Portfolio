import { ReactNode } from 'react';
import { Reveal } from './MotionPrimitives';

interface SectionHeaderProps {
  number: string;
  kicker: string;
  heading: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({
  number,
  kicker,
  heading,
  subtitle,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-col justify-between gap-5 border-b border-slate-200/80 pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] tabular-nums">
            {number}
          </span>
          <span className="h-px w-7 bg-[#2563EB]/35" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wide text-slate-500">
            {kicker}
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          {heading}
        </h2>

        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {rightSlot && <div className="self-start md:self-auto">{rightSlot}</div>}
    </Reveal>
  );
}
