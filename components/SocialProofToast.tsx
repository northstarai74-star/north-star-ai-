"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const messages = [
  "Dr. Sarah M. from Manchester just secured priority access",
  "A dental clinic in London booked their setup call today",
  "Dr. James T. from Birmingham just secured priority access",
  "A practice in Leeds recovered 6 bookings in their first week",
];

export default function SocialProofToast() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [idx, setIdx] = useState(-1);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isDesktop || reduced) return;

    let i = 0;
    let hideTimer: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    const display = () => {
      setIdx(i % messages.length);
      setShow(true);
      hideTimer = setTimeout(() => setShow(false), 5000);
      i += 1;
    };

    const first = setTimeout(() => {
      display();
      interval = setInterval(display, 25000);
    }, 8000);

    return () => {
      clearTimeout(first);
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, [isDesktop, reduced]);

  if (!isDesktop || reduced) return null;

  return (
    <AnimatePresence>
      {show && idx >= 0 && (
        <motion.div
          initial={{ x: -140, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -140, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-6 z-40 max-w-xs rounded-xl border border-line border-l-4 border-l-accent bg-card px-4 py-3 shadow-glow"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 flex-shrink-0 rounded-full bg-accent animate-dot-pulse" />
            <p className="text-xs leading-snug text-muted">{messages[idx]}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
