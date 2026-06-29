"use client";

import { useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export default function TiltCard({ children, className = "" }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const enabled = isDesktop && !reduced;

  const [transform, setTransform] = useState<string | undefined>(undefined);
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 16;
    const rotateY = (px - 0.5) * 16;
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    );
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => enabled && setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setTransform(undefined);
      }}
      style={{ transform }}
      className={`${className} ${
        hovering ? "" : "transition-transform duration-300"
      } will-change-transform`}
    >
      {children}
    </div>
  );
}
