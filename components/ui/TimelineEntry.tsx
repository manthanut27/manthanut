"use client";

interface TimelineEntryProps {
  year: string;
  title: string;
  desc: string;
  isLast?: boolean;
}

export function TimelineEntry({ year, title, desc, isLast = false }: TimelineEntryProps) {
  return (
    <div className="relative flex gap-6 md:gap-10 pb-10">
      {/* Vertical line + dot */}
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-mercury-blue border-2 border-mercury-blue z-10 shrink-0 mt-1.5" />
        {!isLast && (
          <div className="w-[1px] flex-1 bg-lead/60 mt-1" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-2">
        <span className="text-caption uppercase text-mercury-blue tracking-[0.24px] block mb-1">
          {year}
        </span>
        <h3 className="text-heading-sm text-starlight mb-2">{title}</h3>
        <p className="text-body text-silver leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
