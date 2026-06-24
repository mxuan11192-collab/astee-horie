"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  className,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPosition((x / rect.width) * 100);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl shadow-2xl",
        className,
      )}
      onMouseMove={(e) => e.buttons === 1 && updatePosition(e.clientX)}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updatePosition(touch.clientX);
      }}
      onClick={(e) => updatePosition(e.clientX)}
    >
      <Image src={afterSrc} alt={afterLabel} fill className="object-cover" sizes="100vw" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image src={beforeSrc} alt={beforeLabel} fill className="object-cover" sizes="100vw" />
      </div>
      <div
        className="absolute bottom-0 top-0 z-10 w-1 bg-white shadow-lg"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0E4DA4] text-white shadow-xl">
          ↔
        </div>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
        {beforeLabel}
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-[#0E4DA4] px-3 py-1 text-xs font-semibold text-white">
        {afterLabel}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute bottom-4 left-1/2 z-20 w-[min(280px,80%)] -translate-x-1/2 accent-[#0E4DA4]"
        aria-label="Before after slider"
      />
    </div>
  );
}
