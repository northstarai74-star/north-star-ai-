"use client";

import { motion, useReducedMotion } from "framer-motion";
import CTAButton from "./CTAButton";
import HearMaya from "./HearMaya";
import HeroBackground from "./HeroBackground";
import MagneticButton from "./MagneticButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FREE_DEMO_URL, PRIORITY_ACCESS_URL } from "@/lib/links";

function NorthStarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-background" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5l2.2 6.3 6.3 2.2-6.3 2.2L12 22.5l-2.2-6.3L3.5 12l6.3-2.2L12 1.5z" />
    </svg>
  );
}

const avatars = [
  "from-teal-400 to-emerald-600",
  "from-sky-400 to-indigo-600",
  "from-fuchsia-400 to-purple-600",
  "from-amber-300 to-orange-500",
];

export default function Hero() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const reveal = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
          },
        };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <HeroBackground />

      {/* glow behind the card */}
      <div
        className="teal-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[640px] w-[820px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />

      <motion.div
        {...reveal(0)}
        className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl sm:p-12"
      >
        {/* logo */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent shadow-glow-md">
          <NorthStarIcon />
        </div>

        {/* badge */}
        <div className="mt-7 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-xs text-muted">
            <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-background">
              New
            </span>
            Now onboarding UK dental clinics
          </span>
        </div>

        {/* headline */}
        <h1 className="mt-6 font-serif text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl">
          Never miss another patient call.
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
          Maya, your AI receptionist, answers every call, books patients
          directly into your diary, and follows up automatically — so you never
          lose a patient to a competitor again.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <MagneticButton enabled={isDesktop && !reduced}>
            <CTAButton label="Get Priority Access — £100" href={PRIORITY_ACCESS_URL} />
          </MagneticButton>
          <CTAButton label="Book a free demo" href={FREE_DEMO_URL} variant="ghost" />
        </div>

        {/* social proof */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <div className="flex -space-x-2">
            {avatars.map((grad, i) => (
              <span
                key={i}
                className={`h-7 w-7 rounded-full border-2 border-card bg-gradient-to-br ${grad}`}
              />
            ))}
          </div>
          <span className="text-sm text-muted">Join 200+ UK clinics</span>
        </div>

        {/* social link */}
        <div className="mt-7">
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="North Star AI on X"
            className="inline-flex text-muted transition-colors hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
            </svg>
          </a>
        </div>
      </motion.div>

      {/* Hear Maya interactive demo */}
      <motion.div {...reveal(0.15)} className="w-full">
        <HearMaya />
      </motion.div>
    </section>
  );
}
