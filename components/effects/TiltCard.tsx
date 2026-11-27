"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface TiltSpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  enableTilt?: boolean;
  animatedBorder?: boolean;
  maxTilt?: number;
}

export function TiltSpotlightCard({
  children,
  className,
  innerClassName,
  enableTilt = true,
  animatedBorder = true,
  maxTilt = 6,
}: TiltSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarse = useMediaQuery("(pointer: coarse)");

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const interactive = !prefersReduced && !isCoarse;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100, active: true });

    if (enableTilt) {
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      setTilt({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        interactive && enableTilt
          ? { rotateX: tilt.rx, rotateY: tilt.ry }
          : { rotateX: 0, rotateY: 0 }
      }
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className={cn(
        "group relative rounded-[24px] p-[1px] transition-shadow duration-300",
        animatedBorder
          ? "bg-[var(--border-subtle)] hover:bg-gradient-to-br hover:from-[#5B7FC0] hover:via-[#0B4DA2] hover:to-[#163E73] animated-gradient-border"
          : "bg-[var(--border-subtle)]",
        className
      )}
    >
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[23px] bg-[var(--bg-elevated)]",
          innerClassName
        )}
      >
        {/* Mouse-follow spotlight glow */}
        {interactive && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(91, 127, 192, 0.16), transparent 60%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}
