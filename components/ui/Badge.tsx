"use client";

import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "available" | "live" | "wip";
  className?: string;
}

export function Badge({ children, variant = "available", className = "" }: BadgeProps) {
  const base = "inline-flex items-center gap-2 text-[12px] font-[480] tracking-[0.24px]";

  const variants = {
    available: "bg-mercury-blue text-pure-white rounded-[32px] px-3 py-1.5",
    live: "text-starlight",
    wip: "text-starlight",
  };

  const dotColors = {
    available: "",
    live: "bg-emerald-400",
    wip: "bg-amber-400",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {(variant === "live" || variant === "wip") && (
        <span
          className={`w-2 h-2 rounded-full ${dotColors[variant]} ${
            variant === "live" ? "animate-pulse-soft" : ""
          }`}
        />
      )}
      {variant === "available" && (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
      )}
      {children}
    </span>
  );
}
