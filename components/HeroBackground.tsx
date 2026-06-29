"use client";

import { useReducedMotion } from "framer-motion";

export default function HeroBackground() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* drifting dot grid */}
      <div
        className={`absolute inset-0 dot-grid ${reduced ? "" : "dot-grid-animated"}`}
      />

      {/* two pulsing teal radial glows behind the headline */}
      <div
        className={`absolute left-[20%] top-12 h-[420px] w-[420px] rounded-full bg-accent/30 blur-[150px] ${
          reduced ? "opacity-40" : "animate-blob-pulse"
        }`}
      />
      <div
        className={`absolute right-[18%] top-0 h-[360px] w-[360px] rounded-full bg-accent/20 blur-[150px] ${
          reduced ? "opacity-40" : "animate-blob-pulse"
        }`}
        style={reduced ? undefined : { animationDelay: "2s" }}
      />

      {/* radar sweep line */}
      {!reduced && <div className="radar-sweep" />}
    </div>
  );
}
