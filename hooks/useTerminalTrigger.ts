"use client";

import { useEffect, useCallback, useRef } from "react";

export function useTerminalTrigger(onTrigger: () => void) {
  const bufferRef = useRef("");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const TRIGGER_WORD = "manthan";

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't trigger when typing in inputs
      const tag = (e.target as HTMLElement).tagName?.toLowerCase();
      const isEditable = (e.target as HTMLElement).isContentEditable;
      if (tag === "input" || tag === "textarea" || isEditable) return;

      // Only track single character keys
      if (e.key.length !== 1) return;

      // Clear previous timeout
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      // Add to buffer
      bufferRef.current += e.key.toLowerCase();

      // Check for match
      if (bufferRef.current.includes(TRIGGER_WORD)) {
        bufferRef.current = "";
        onTrigger();
        return;
      }

      // Keep buffer trimmed — only last N chars needed
      if (bufferRef.current.length > TRIGGER_WORD.length * 2) {
        bufferRef.current = bufferRef.current.slice(-TRIGGER_WORD.length);
      }

      // Reset buffer after 3s inactivity
      timeoutRef.current = setTimeout(() => {
        bufferRef.current = "";
      }, 3000);
    },
    [onTrigger]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [handleKeyDown]);
}
