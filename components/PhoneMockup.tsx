"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const ticker = [
  "Maya answered +44 7700 — booked Thu 2:30pm",
  "Missed-call follow-up sent — patient replied",
  "New booking — Friday 10:00am",
  "Reminder sent to 14 patients",
];

export default function PhoneMockup() {
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setTick((v) => (v + 1) % ticker.length), 3000);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <div className="relative mx-auto w-[280px]">
      {/* glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 scale-90 rounded-[3rem] bg-accent/25 blur-[90px]"
        aria-hidden="true"
      />

      {/* device frame */}
      <div className="rounded-[2.75rem] border border-line bg-[#08080c] p-3 shadow-glow-lg">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/5 bg-gradient-to-b from-accent/20 via-card to-background">
          {/* dynamic island */}
          <div className="absolute left-1/2 top-3 h-6 w-24 -translate-x-1/2 rounded-full bg-black/80" />

          <div className="px-5 pb-7 pt-12 text-left">
            {/* header */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Maya</span>
              <span className="flex items-center gap-1.5 text-[10px] text-muted">
                <span className="relative flex h-2 w-2">
                  {!reduced && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                </span>
                Active
              </span>
            </div>

            {/* hero stat */}
            <p className="mt-6 font-serif text-4xl leading-none text-white">14</p>
            <p className="mt-1 text-xs text-muted">calls answered today</p>

            {/* call cards */}
            <div className="mt-5 space-y-2.5">
              <div className="rounded-xl border border-line bg-background/60 px-3 py-2.5">
                <p className="text-xs font-medium text-white">Patient: John M.</p>
                <p className="text-[10px] text-accent">Answered · booked Thu 2:30pm</p>
              </div>
              <div className="rounded-xl border border-line bg-background/60 px-3 py-2.5">
                <p className="text-xs font-medium text-white">Patient: Sarah T.</p>
                <p className="text-[10px] text-accent">Follow-up sent · replied</p>
              </div>
            </div>

            {/* live ticker */}
            <div className="mt-5 flex items-center gap-2 border-t border-line pt-3 text-[10px] text-muted">
              <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
              <div className="relative h-3 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={tick}
                    initial={reduced ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 truncate"
                  >
                    {ticker[tick]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
