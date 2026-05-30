"use client";

import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-[var(--font-body)] text-[16px] font-[480] transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-mercury-blue text-pure-white rounded-[32px] px-[24px] py-[16px] hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]",
    secondary:
      "bg-ghost-blue/20 text-starlight rounded-[40px] px-[20px] py-[8px] hover:bg-ghost-blue/30 hover:scale-[1.02] active:scale-[0.98]",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
