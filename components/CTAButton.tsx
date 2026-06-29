"use client";

import { useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface CTAButtonProps {
  label: string;
  href: string;
  variant?: "primary" | "ghost";
  fullWidth?: boolean;
  compact?: boolean;
  arrow?: boolean;
  className?: string;
}

export default function CTAButton({
  label,
  href,
  variant = "primary",
  fullWidth = false,
  compact = false,
  arrow = false,
  className = "",
}: CTAButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
  };

  const size = compact ? "px-6 py-3 text-sm" : "px-8 py-4 text-base";
  const variantCls =
    variant === "primary"
      ? "bg-accent text-background animate-cta-pulse hover:[animation:none] hover:shadow-[0_0_30px_rgba(0,212,200,0.7),0_0_80px_rgba(0,212,200,0.25)]"
      : "border border-white/15 bg-white/[0.04] text-white hover:border-accent/50";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-transform duration-200 hover:scale-[1.03] ${size} ${variantCls} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {label}
        {arrow && (
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        )}
      </span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute z-0 h-4 w-4 animate-ripple rounded-full bg-background/30"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </a>
  );
}
