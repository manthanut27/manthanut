"use client";

interface SkillPillProps {
  name: string;
}

export function SkillPill({ name }: SkillPillProps) {
  return (
    <span className="inline-flex items-center bg-graphite text-starlight text-[14px] font-[400] px-4 py-2 rounded-[4px] border border-transparent hover:border-lead/40 transition-all duration-200">
      {name}
    </span>
  );
}
