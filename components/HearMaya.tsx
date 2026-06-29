"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Role = "Caller" | "Maya";
interface ScriptLine {
  role: Role;
  text: string;
  pre: number;
}

const script: ScriptLine[] = [
  { role: "Caller", pre: 300, text: "Hi, I'd like to book a dental appointment for next week" },
  {
    role: "Maya",
    pre: 800,
    text: "Of course! I'd be happy to help you book that in. Could I take your name and which days work best for you?",
  },
  { role: "Caller", pre: 1000, text: "It's John, Thursday or Friday works for me" },
  {
    role: "Maya",
    pre: 600,
    text: "Perfect, John. I have Thursday at 2:30pm or Friday at 10am available. Which would you prefer?",
  },
  { role: "Caller", pre: 500, text: "Thursday please" },
  {
    role: "Maya",
    pre: 400,
    text: "Brilliant — I've booked you in for Thursday at 2:30pm. You'll receive a confirmation text shortly. Is there anything else I can help with?",
  },
];

export default function HearMaya() {
  const reduced = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [items, setItems] = useState<{ role: Role; text: string }[]>([]);
  const [typingRole, setTypingRole] = useState<Role | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  const start = () => {
    if (started) return;
    setStarted(true);

    if (reduced) {
      setItems(script.map((m) => ({ role: m.role, text: m.text })));
      return;
    }

    let idx = 0;
    const next = () => {
      if (idx >= script.length) {
        setTypingRole(null);
        return;
      }
      const line = script[idx];
      setTypingRole(line.role);
      timers.current.push(
        setTimeout(() => {
          setTypingRole(null);
          const words = line.text.split(" ");
          let wi = 0;
          setItems((prev) => [...prev, { role: line.role, text: "" }]);
          const typeWord = () => {
            const curWi = wi + 1;
            setItems((prev) => {
              const n = [...prev];
              n[n.length - 1] = {
                role: line.role,
                text: words.slice(0, curWi).join(" "),
              };
              return n;
            });
            if (curWi < words.length) {
              wi = curWi;
              timers.current.push(setTimeout(typeWord, 55));
            } else {
              idx += 1;
              timers.current.push(setTimeout(next, 450));
            }
          };
          typeWord();
        }, line.pre)
      );
    };
    next();
  };

  const scrollToOffer = () => {
    document.getElementById("priority-access")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-xl">
      {!started && (
        <button
          onClick={start}
          className="mx-auto flex items-center gap-3 rounded-full border border-line bg-card px-6 py-3 text-sm font-medium text-white transition-colors hover:border-accent/50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs text-background">
            ▶
          </span>
          Hear Maya answer a call
        </button>
      )}

      <AnimatePresence>
        {started && (
          <motion.div
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="rounded-3xl border border-line bg-card p-5 text-left sm:p-6">
              <div className="space-y-3">
                {items.map((it, i) => (
                  <Bubble key={i} role={it.role} text={it.text} />
                ))}
                {typingRole && <TypingBubble role={typingRole} />}
              </div>
              <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
                ↑ This is Maya. She does this 24/7, for every call your clinic
                receives.
              </p>
              <button
                onClick={scrollToOffer}
                className="mt-2 text-sm font-medium text-accent transition-opacity hover:opacity-80"
              >
                Get Maya for your clinic →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Bubble({ role, text }: { role: Role; text: string }) {
  const isMaya = role === "Maya";
  return (
    <div className={`flex ${isMaya ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
          isMaya
            ? "rounded-tr-sm bg-accent/15 text-white"
            : "rounded-tl-sm bg-background/70 text-muted"
        }`}
      >
        <span
          className={`mb-0.5 block text-[10px] font-semibold uppercase tracking-wide ${
            isMaya ? "text-accent" : "text-muted/70"
          }`}
        >
          {role}
        </span>
        {text}
      </div>
    </div>
  );
}

function TypingBubble({ role }: { role: Role }) {
  const isMaya = role === "Maya";
  return (
    <div className={`flex ${isMaya ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex items-center gap-1 rounded-2xl px-4 py-3 ${
          isMaya ? "bg-accent/15" : "bg-background/70"
        }`}
      >
        <Dot />
        <Dot delay={0.15} />
        <Dot delay={0.3} />
      </div>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      className="h-1.5 w-1.5 rounded-full bg-muted"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 0.9, repeat: Infinity, delay }}
    />
  );
}
