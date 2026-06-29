"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useEffect, useState } from "react";
import CTAButton from "./CTAButton";
import { PRIORITY_ACCESS_URL } from "@/lib/links";

export default function StickyCTABar() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const [dismissed, setDismissed] = useState(true); // assume dismissed until mount to avoid flash

  useEffect(() => {
    setDismissed(sessionStorage.getItem("stickyCtaDismissed") === "1");
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    setPastHero(y > 300);
  });

  const dismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("stickyCtaDismissed", "1");
  };

  const show = pastHero && !dismissed;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduced ? { opacity: 0 } : { y: "100%" }}
          animate={reduced ? { opacity: 1 } : { y: 0 }}
          exit={reduced ? { opacity: 0 } : { y: "100%" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-accent/40 bg-card/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-4 sm:flex-row sm:justify-between">
            <p className="text-center text-sm font-medium text-white sm:text-left">
              Stop losing patients to missed calls.
            </p>
            <div className="flex w-full items-center gap-3 sm:w-auto">
              <div className="flex-1 sm:flex-none">
                <CTAButton
                  label="Get Priority Access — £100"
                  href={PRIORITY_ACCESS_URL}
                  compact
                  fullWidth
                />
              </div>
              <button
                onClick={dismiss}
                aria-label="Dismiss"
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-line hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
