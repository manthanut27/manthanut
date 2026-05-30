"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TimelineEntry } from "@/components/ui/TimelineEntry";
import { timelineData } from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".timeline-entry", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="bg-midnight-slate py-[80px] md:py-[120px]"
    >
      <div className="section-container">
        <div className="mb-12 md:mb-16">
          <span className="text-caption uppercase text-mercury-blue tracking-[0.24px] block mb-3">
            Experience
          </span>
          <h2 className="text-heading text-starlight">Timeline.</h2>
        </div>

        <div className="timeline-container max-w-2xl">
          {timelineData.map((item, i) => (
            <div key={item.year + item.title} className="timeline-entry">
              <TimelineEntry
                year={item.year}
                title={item.title}
                desc={item.desc}
                isLast={i === timelineData.length - 1}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
