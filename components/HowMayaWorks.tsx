"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

/* ---------- CSS mockups (no images) ---------- */

function CallMockup() {
  return (
    <div className="rounded-2xl border border-line bg-background/60 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent">
            📞
          </span>
          <div>
            <p className="text-sm font-medium text-white">Incoming call</p>
            <p className="text-xs text-muted">Patient: John M.</p>
          </div>
        </div>
        <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
          Answered
        </span>
      </div>
      <div className="mt-5 space-y-3">
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-card px-4 py-2 text-sm text-muted">
          “Hi, do you have anything available this week for a check-up?”
        </div>
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-accent/15 px-4 py-2 text-sm text-white">
          “Of course — I can offer Thursday at 2pm or Friday at 10am. Which
          suits you best?”
        </div>
      </div>
    </div>
  );
}

function CalendarMockup() {
  const slots = [
    { time: "09:00", state: "booked" },
    { time: "10:30", state: "booked" },
    { time: "12:00", state: "open" },
    { time: "14:00", state: "booking" },
    { time: "15:30", state: "open" },
    { time: "16:45", state: "booked" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-background/60 p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-white">Thursday — Diary</p>
        <span className="text-xs text-muted">3 of 6 booked</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {slots.map((slot) => (
          <div
            key={slot.time}
            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm ${
              slot.state === "booked"
                ? "border-accent/40 bg-accent/10 text-white"
                : slot.state === "booking"
                ? "border-accent bg-accent/20 text-white shadow-glow"
                : "border-line bg-card text-muted"
            }`}
          >
            <span>{slot.time}</span>
            <span className="text-xs">
              {slot.state === "booked"
                ? "Booked"
                : slot.state === "booking"
                ? "Booking…"
                : "Open"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FollowUpMockup() {
  const items = [
    { title: "Missed call follow-up", body: "Called back Sarah T. in 2 mins" },
    { title: "Reminder sent", body: "Appointment reminder → 14 patients" },
    { title: "Recovered booking", body: "James P. rebooked for Friday 11am" },
  ];
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex items-start gap-3 rounded-2xl border border-line bg-background/60 p-4"
        >
          <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
            ✓
          </span>
          <div>
            <p className="text-sm font-medium text-white">{item.title}</p>
            <p className="text-xs text-muted">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function QueryMockup() {
  const qa = [
    { q: "What are your opening hours?", a: "Mon–Fri, 8am to 6pm." },
    { q: "Do you take new NHS patients?", a: "Yes — I can register you now." },
    { q: "Where are you located?", a: "12 High Street, just by the station." },
  ];
  return (
    <div className="space-y-3 rounded-2xl border border-line bg-background/60 p-5">
      {qa.map((item) => (
        <div key={item.q} className="space-y-2">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-card px-4 py-2 text-sm text-muted">
            {item.q}
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-accent/15 px-4 py-2 text-sm text-white">
            {item.a}
          </div>
        </div>
      ))}
    </div>
  );
}

function AnalyticsMockup() {
  const bars = [60, 80, 45, 95, 70, 55, 85];
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="rounded-2xl border border-line bg-background/60 p-5">
      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-card p-3">
          <p className="text-2xl font-bold text-accent">312</p>
          <p className="text-xs text-muted">Calls this month</p>
        </div>
        <div className="rounded-xl border border-line bg-card p-3">
          <p className="text-2xl font-bold text-accent">£12,600</p>
          <p className="text-xs text-muted">Revenue recovered</p>
        </div>
      </div>
      <div className="flex h-28 items-end justify-between gap-2">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <div
              className="w-full rounded-t-md bg-accent/70"
              style={{ height: `${h}%` }}
            />
            <span className="text-[10px] text-muted">{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Tab data ---------- */

const tabs = [
  {
    title: "Answers every call",
    body: "Maya picks up every inbound call, 24 hours a day, 7 days a week. No voicemail. No hold music. No missed opportunities.",
    mockup: <CallMockup />,
  },
  {
    title: "Books into your diary",
    body: "Maya integrates with your existing practice management system and books appointments directly — no manual entry, no double bookings.",
    mockup: <CalendarMockup />,
  },
  {
    title: "Follows up automatically",
    body: "When a patient misses a call, Maya calls back within minutes. When an appointment is booked, Maya sends reminders. Your no-show rate drops immediately.",
    mockup: <FollowUpMockup />,
  },
  {
    title: "Handles patient queries",
    body: "Opening hours, pricing, directions, new patient registration — Maya answers it all without putting patients on hold or disturbing your team.",
    mockup: <QueryMockup />,
  },
  {
    title: "Full analytics dashboard",
    body: "Every call logged, every booking tracked, every missed call followed up. See exactly what Maya is doing and what revenue she's recovering.",
    mockup: <AnalyticsMockup />,
  },
];

export default function HowMayaWorks() {
  const reduced = useReducedMotion();
  const [[active, dir], setActive] = useState<[number, number]>([0, 0]);
  const [openMobile, setOpenMobile] = useState<number | null>(0);

  const select = (i: number) => setActive([i, i > active ? 1 : -1]);

  const variants = reduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (d: number) => ({ x: d >= 0 ? 48 : -48, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d >= 0 ? -48 : 48, opacity: 0 }),
      };

  return (
    <>
      {/* Desktop: tabs left, panel right */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-[minmax(0,360px)_1fr]">
        <div className="flex flex-col gap-2">
          {tabs.map((tab, i) => (
            <button
              key={tab.title}
              onClick={() => select(i)}
              className="relative rounded-2xl px-5 py-4 text-left transition-colors duration-200"
            >
              {active === i && (
                <motion.span
                  layoutId="tabPill"
                  className="absolute inset-0 rounded-2xl border border-accent/50 bg-card shadow-glow"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    active === i
                      ? "bg-accent text-background"
                      : "bg-line text-muted"
                  }`}
                >
                  {i + 1}
                </span>
                <span
                  className={`text-base font-medium ${
                    active === i ? "text-white" : "text-muted"
                  }`}
                >
                  {tab.title}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="shimmer relative overflow-hidden rounded-3xl border border-line bg-card/60 p-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-xl font-semibold text-white">
                {tabs[active].title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {tabs[active].body}
              </p>
              <div className="mt-6">{tabs[active].mockup}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: accordion */}
      <div className="flex flex-col gap-3 lg:hidden">
        {tabs.map((tab, i) => {
          const isOpen = openMobile === i;
          return (
            <div
              key={tab.title}
              className={`rounded-2xl border bg-card/60 px-5 transition-colors duration-200 ${
                isOpen ? "border-accent/50" : "border-line"
              }`}
            >
              <button
                onClick={() => setOpenMobile(isOpen ? null : i)}
                className="flex w-full items-center gap-3 py-4 text-left"
                aria-expanded={isOpen}
              >
                <span
                  className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    isOpen ? "bg-accent text-background" : "bg-line text-muted"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="text-base font-medium text-white">
                  {tab.title}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm leading-relaxed text-muted">
                      {tab.body}
                    </p>
                    <div className="mb-5 mt-4">{tab.mockup}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </>
  );
}
