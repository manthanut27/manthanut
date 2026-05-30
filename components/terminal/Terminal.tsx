"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { handleCommand } from "@/data/terminal-commands";
import { useTerminalTrigger } from "@/hooks/useTerminalTrigger";

interface TerminalLine {
  type: "input" | "output";
  text: string;
}

export function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: "output", text: "Welcome to manthan.terminal v1.0" },
    { type: "output", text: "Type 'help' for available commands." },
    { type: "output", text: "" },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useTerminalTrigger(useCallback(() => setIsOpen(true), []));

  // Focus input when terminal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Scroll to bottom on new output
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const processCommand = (cmd: string) => {
    const result = handleCommand(cmd);

    if (result.type === "clear") {
      setHistory([]);
      return;
    }

    if (result.type === "exit") {
      setIsOpen(false);
      return;
    }

    setHistory((prev) => [
      ...prev,
      { type: "input", text: cmd },
      ...(result.lines?.map((line) => ({ type: "output" as const, text: line })) || []),
      { type: "output", text: "" },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    processCommand(input);
    setInput("");
  };

  if (typeof window === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] bg-deep-space/98 flex flex-col font-mono"
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-lead/20">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[13px] text-lead ml-2">
                manthan@portfolio:~
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-lead hover:text-starlight text-[13px] transition-colors"
            >
              [ESC to close]
            </button>
          </div>

          {/* Terminal body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-0.5"
          >
            {history.map((line, i) => (
              <div key={i} className="text-[14px] leading-relaxed">
                {line.type === "input" ? (
                  <span>
                    <span className="text-mercury-blue">❯ </span>
                    <span className="text-starlight">{line.text}</span>
                  </span>
                ) : (
                  <span className="text-silver whitespace-pre">{line.text}</span>
                )}
              </div>
            ))}

            {/* Input line */}
            <form onSubmit={handleSubmit} className="flex items-center mt-1">
              <span className="text-mercury-blue text-[14px]">❯ </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-starlight text-[14px] ml-1 caret-mercury-blue"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
