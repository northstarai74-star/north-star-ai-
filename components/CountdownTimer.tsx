"use client";

import { useEffect, useState } from "react";

function getRemaining() {
  const now = new Date();
  const target = new Date(now);
  const day = now.getDay(); // 0 = Sunday
  const daysUntilSunday = (7 - day) % 7;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(24, 0, 0, 0); // midnight at the end of Sunday

  let diff = target.getTime() - now.getTime();
  if (diff < 0) diff += 7 * 24 * 3600 * 1000;

  const totalSec = Math.floor(diff / 1000);
  return {
    h: Math.floor(totalSec / 3600),
    m: Math.floor((totalSec % 3600) / 60),
    s: totalSec % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function CountdownTimer() {
  const [t, setT] = useState<{ h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    setT(getRemaining());
    const id = setInterval(() => setT(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="text-center">
      <p className="text-sm text-muted">This week&apos;s priority slots reset in:</p>
      <div
        className="mt-3 flex items-start justify-center gap-2 font-mono text-3xl font-bold tabular-nums text-accent sm:text-4xl"
        suppressHydrationWarning
      >
        {t ? (
          <>
            <Unit value={pad(t.h)} label="hrs" />
            <Sep />
            <Unit value={pad(t.m)} label="min" />
            <Sep />
            <Unit value={pad(t.s)} label="sec" />
          </>
        ) : (
          <span className="opacity-40">--:--:--</span>
        )}
      </div>
      <p className="mt-3 text-xs text-muted">
        New slots open weekly — current week almost full
      </p>
    </div>
  );
}

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <span className="flex flex-col items-center">
      <span className="rounded-lg border border-line bg-background/60 px-3 py-2">
        {value}
      </span>
      <span className="mt-1 text-[10px] font-normal uppercase tracking-wide text-muted">
        {label}
      </span>
    </span>
  );
}

function Sep() {
  return <span className="pt-2 text-accent/40">:</span>;
}
