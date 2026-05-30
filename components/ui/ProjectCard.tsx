"use client";

import { Badge } from "./Badge";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div
      onClick={onClick}
      className="group bg-graphite border border-lead/50 rounded-none p-6 cursor-pointer transition-all duration-300 hover:border-lead hover:bg-graphite/80 flex flex-col gap-4"
    >
      {/* Placeholder gradient card for screenshot area */}
      <div className="w-full h-40 rounded-[4px] bg-gradient-to-br from-midnight-slate via-graphite to-deep-space relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(82,102,235,0.08),transparent_60%)]" />
        <div className="absolute bottom-3 right-3">
          <Badge variant={project.status === "live" ? "live" : "wip"}>
            {project.status === "live" ? "Live" : "In Progress"}
          </Badge>
        </div>
      </div>

      {/* Project info */}
      <div className="flex flex-col gap-3 flex-1">
        <h3 className="text-heading-sm text-starlight group-hover:text-pure-white transition-colors">
          {project.name}
        </h3>
        <p className="text-body-sm text-silver leading-relaxed flex-1">
          {project.shortDesc}
        </p>

        {/* Tech stack pills */}
        <div className="flex flex-wrap gap-2 mt-1">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[12px] font-[400] text-lead border border-lead/40 bg-graphite px-2 py-0.5 rounded-[4px]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="text-[12px] text-lead">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        {/* View link */}
        <span className="text-body-sm text-mercury-blue font-[480] mt-2 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
          View Project
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  );
}
