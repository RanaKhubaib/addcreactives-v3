"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before · Legacy Baseline",
  afterLabel = "After · Redesigned Concept",
  alt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Before and after visual comparison"
      data-cursor="Drag"
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) {
          updateFromClientX(e.clientX);
        }
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[#10182B] select-none touch-none cursor-ew-resize"
    >
      {/* After Image (Full background) */}
      <Image
        src={afterSrc}
        alt={`${alt} - after`}
        fill
        loading="eager"
        sizes="(max-width: 1024px) 100vw, 1100px"
        className="object-cover"
      />

      {/* Before Image (Clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={`${alt} - before`}
          fill
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 1100px"
          className="object-cover"
        />
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-[#0A0F1C]/80 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-white backdrop-blur-md">
        {beforeLabel}
      </div>
      <div className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-[#0B4DA2]/90 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-white backdrop-blur-md">
        {afterLabel}
      </div>

      {/* Divider Line & Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-[0_0_16px_rgba(0,0,0,0.45)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#0B4DA2] text-white shadow-xl">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      {/* Keyboard accessible range slider */}
      <input
        type="range"
        min={4}
        max={96}
        value={Math.round(position)}
        aria-label="Comparison slider percentage"
        onChange={(e) => setPosition(Number(e.target.value))}
        className="sr-only"
      />
    </div>
  );
}
