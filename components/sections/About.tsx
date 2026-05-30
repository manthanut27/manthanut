"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StatCard } from "@/components/ui/StatCard";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "GPA", value: "8.75 / 10" },
  { label: "Projects Shipped", value: "6+" },
  { label: "Based in", value: "Diva, Thane" },
  
];

export function About() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text from left
      gsap.from(".about-text", {
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-text",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Animate stat cards from right, staggered
      gsap.from(".stat-card", {
        x: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stat-cards-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="bg-midnight-slate py-[80px] md:py-[120px]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column — text */}
          <div className="about-text flex flex-col gap-6">
            <span className="text-caption uppercase text-mercury-blue tracking-[0.24px]">
              About
            </span>
            <h2 className="text-heading text-starlight">
              A builder who ships.
            </h2>
            <p className="text-body text-silver leading-relaxed">
              I&apos;m Manthan, a final-year BCA student at Sahyog College
              (Mumbai University), graduating 2026. I build full-stack products
              solo — from database to deployment. Currently open to fresher
              roles in Mumbai/Thane/Navi Mumbai and freelance projects anywhere.
            </p>
            <a
              href="https://github.com/manthanut27"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-body-sm text-starlight hover:text-mercury-blue transition-colors w-fit"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              github.com/manthanut27
            </a>
          </div>

          {/* Right column — stat cards */}
          <div className="stat-cards-grid grid grid-cols-2 gap-4 content-start">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <StatCard label={stat.label} value={stat.value} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
