"use client";

interface StatCardProps {
  label: string;
  value: string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-graphite rounded-[4px] p-6 flex flex-col gap-2 border border-transparent hover:border-lead/30 transition-colors duration-300">
      <span className="text-caption uppercase text-mercury-blue tracking-[0.24px]">
        {label}
      </span>
      <span className="text-heading-sm text-starlight">{value}</span>
    </div>
  );
}
