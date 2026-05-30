"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { projects, type Project } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="projects"
        ref={containerRef}
        className="bg-deep-space py-[80px] md:py-[120px]"
      >
        <div className="section-container">
          {/* Section header */}
          <div className="mb-12 md:mb-16">
            <span className="text-caption uppercase text-mercury-blue tracking-[0.24px] block mb-3">
              Projects
            </span>
            <h2 className="text-heading-lg text-starlight">
              Things I&apos;ve built.
            </h2>
          </div>

          {/* Project grid */}
          <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <ProjectCard
                  project={project}
                  onClick={() => setActiveProject(project)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <ProjectModal
        project={activeProject}
        isOpen={!!activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
