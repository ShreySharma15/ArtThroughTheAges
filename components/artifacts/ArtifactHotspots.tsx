"use client";

import React, { useState } from "react";
import { Hotspot } from "@/types/hotspot";
import { Info, X, Sparkles } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

interface ArtifactHotspotsProps {
  hotspots?: Hotspot[];
  onSelectHotspot?: (hotspot: Hotspot) => void;
}

export default function ArtifactHotspots({ hotspots, onSelectHotspot }: ArtifactHotspotsProps) {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  if (!hotspots || hotspots.length === 0) return null;

  const handleHotspotClick = (spot: Hotspot) => {
    soundSynth.playClick();
    setActiveHotspot(spot);
    if (onSelectHotspot) {
      onSelectHotspot(spot);
    }
  };

  return (
    <>
      {/* Hotspot Pins Layer (Absolute coordinates over artifact container) */}
      <div className="absolute inset-0 pointer-events-none">
        {hotspots.map((spot, idx) => (
          <div
            key={spot.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            style={{
              left: `${spot.position.x}%`,
              top: `${spot.position.y}%`,
            }}
          >
            {/* Minimum 44px x 44px touch target hitbox wrapper */}
            <button
              onClick={() => handleHotspotClick(spot)}
              className="pointer-events-auto w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center group focus:outline-none"
              title={spot.title}
              aria-label={`Inspect hotspot: ${spot.title}`}
            >
              {/* Pulsing Aura */}
              <span className="absolute w-7 h-7 rounded-full bg-amber-400 animate-ping opacity-40 group-hover:opacity-80 pointer-events-none" />

              {/* Pin Node (Visual 28px marker) */}
              <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#111114] border-2 border-amber-400 text-amber-300 text-[11px] font-bold shadow-[0_0_12px_rgba(212,175,55,0.7)] group-hover:scale-125 transition-transform pointer-events-none">
                {idx + 1}
              </span>

              {/* Hover Tooltip Label (desktop only, hidden on touch) */}
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block whitespace-nowrap px-2.5 py-1 rounded bg-black/95 border border-amber-500/40 text-[10px] font-mono text-amber-200 tracking-wider z-30 pointer-events-none">
                {spot.title}
              </span>
            </button>
          </div>
        ))}
      </div>

      {/* Selected Hotspot Detailed Modal / Drawer with Scroll Containment */}
      {activeHotspot && (
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 z-30 bg-[#0d0d10]/95 backdrop-blur-md border border-amber-500/40 rounded-xl p-3.5 sm:p-4 shadow-[0_10px_35px_rgba(0,0,0,0.85)] max-h-[75%] overflow-y-auto animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <h4 className="font-display text-xs sm:text-sm font-semibold text-amber-100 truncate">
                  {activeHotspot.title}
                </h4>
              </div>
              {activeHotspot.sanskritTerm && (
                <span className="text-[11px] sm:text-xs font-serif text-amber-400/90 italic block">
                  {activeHotspot.sanskritTerm}
                </span>
              )}
            </div>

            {/* 40px Close Button Touch Target */}
            <button
              onClick={() => {
                soundSynth.playClick();
                setActiveHotspot(null);
              }}
              className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-stone-400 hover:text-white hover:bg-stone-800 shrink-0 focus:outline-none"
              aria-label="Close hotspot information"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed font-editorial">
            {activeHotspot.description}
          </p>

          <div className="mt-2.5 pt-2 border-t border-stone-800/80 flex items-start gap-1.5 text-[10px] sm:text-[11px] font-mono text-amber-300/80">
            <Info className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
            <span>Significance: {activeHotspot.significance}</span>
          </div>
        </div>
      )}
    </>
  );
}
