"use client";

import React, { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  altTitle: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Proposed 3D Render",
  afterLabel = "Actual Completed Home",
  altTitle,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="space-y-2.5">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!dragging.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-charcoal select-none touch-none cursor-ew-resize shadow-md"
      >
        {/* Base Layer: Actual Completed Photo */}
        <img
          src={afterImage}
          alt={`${altTitle} — ${afterLabel}`}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* Top Clipped Layer: Proposed 3D Render */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={`${altTitle} — ${beforeLabel}`}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-lg bg-charcoal/80 backdrop-blur-xs px-3 py-1 text-xs font-semibold text-white">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-lg bg-forest/90 backdrop-blur-xs px-3 py-1 text-xs font-semibold text-white">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-charcoal shadow-lg border border-line">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Range Fallback & Instruction */}
      <div className="flex items-center justify-between gap-4 text-xs text-ink-muted">
        <span>Drag slider to compare approved 3D design vs. actual execution</span>
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare proposed 3D render and completed photograph"
          className="arch-range w-28"
        />
      </div>
    </div>
  );
}
