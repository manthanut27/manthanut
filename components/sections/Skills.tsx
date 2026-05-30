"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SkillPill } from "@/components/ui/SkillPill";
import { skillCategories } from "@/data/skills";

gsap.registerPlugin(ScrollTrigger);

export function Skills() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-row", {
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-list",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="bg-midnight-slate py-[80px] md:py-[120px]"
    >
      <div className="section-container">
        <div className="mb-12 md:mb-16">
          <span className="text-caption uppercase text-mercury-blue tracking-[0.24px] block mb-3">
            Skills
          </span>
          <h2 className="text-heading text-starlight">
            What I work with.
          </h2>
        </div>

        <div className="skills-list flex flex-col gap-8">
          {skillCategories.map((category) => (
            <div key={category.label} className="skill-row flex flex-col gap-3">
              <span className="text-caption uppercase text-mercury-blue tracking-[0.24px]">
                {category.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillPill key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
