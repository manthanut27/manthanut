"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const roles = ["Full-Stack Developer", "Frontend Engineer", "Freelance Builder"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for role cycling
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === currentRole) {
      // Pause before deleting
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      // Move to next role
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 40);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 80);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const stagger = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-deep-space"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0">
        {/* Hero background image */}
        <img
          src="/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark gradient overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-deep-space/60 via-deep-space/40 to-deep-space" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(82,102,235,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(82,102,235,0.05),transparent_50%)]" />

        {/* Subtle noise texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Animated particles */}
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-mercury-blue/30 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/3 w-0.5 h-0.5 bg-ghost-blue/20 rounded-full animate-float [animation-delay:1s]" />
        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-mercury-blue/20 rounded-full animate-float [animation-delay:2s]" />
        <div className="absolute top-2/3 right-1/4 w-0.5 h-0.5 bg-ghost-blue/15 rounded-full animate-float [animation-delay:0.5s]" />
      </div>

      {/* Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center flex flex-col items-center gap-6 px-6"
      >
        {/* Available badge */}
        <motion.div variants={fadeUp}>
          <Badge variant="available">Available for work</Badge>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          className="text-display text-starlight"
        >
          Manthan Utekar
        </motion.h1>

        {/* Animated role */}
        <motion.div
          variants={fadeUp}
          className="text-heading-sm text-silver font-[400] h-[28px] flex items-center"
        >
          <span>{displayText}</span>
          <span className="inline-block w-[2px] h-[20px] bg-mercury-blue ml-1 animate-blink" />
        </motion.div>

        {/* One-liner */}
        <motion.p
          variants={fadeUp}
          className="text-subheading text-starlight max-w-md"
        >
          Building products that ship.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-4 mt-4"
        >
          <Button variant="primary" href="#projects">
            View My Work
          </Button>
          <Button variant="secondary" href="#contact">
            Work With Me
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] text-lead tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-lead"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
