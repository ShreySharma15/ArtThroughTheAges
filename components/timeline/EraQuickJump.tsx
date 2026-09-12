"use client";

import React from "react";
import { periods } from "@/data/periods";
import { soundSynth } from "@/lib/soundEffects";

interface EraQuickJumpProps {
  activePeriodId: string;
  onSelectPeriod: (id: string) => void;
}

export default function EraQuickJump({ activePeriodId, onSelectPeriod }: EraQuickJumpProps) {
  return (
    <nav
      className="sticky top-[58px] sm:top-[68px] z-40 w-full bg-[#08080a]/95 backdrop-blur-md border-y border-stone-800/80 py-2.5 px-3 sm:px-4 overflow-x-auto no-scrollbar shadow-md scroll-smooth"
      style={{ WebkitOverflowScrolling: "touch" }}
      aria-label="Chronological Era Quick Jump"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 min-w-max px-1">
        <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest mr-1 sm:mr-2 hidden lg:inline">
          CHRONOLOGY:
        </span>
        {periods.map((p) => {
          const isActive = activePeriodId === p.id;
          return (
            <button
              key={p.id}
              onClick={() => {
                soundSynth.playClick();
                onSelectPeriod(p.id);
              }}
              className={`min-h-[40px] px-3 sm:px-3.5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-amber-400 ${
                isActive
                  ? "bg-amber-400 text-black font-bold shadow-[0_0_12px_rgba(212,175,55,0.7)] scale-105"
                  : "bg-stone-900/80 border border-stone-800 text-stone-400 hover:text-amber-200 hover:border-amber-500/40"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? "bg-black" : "bg-amber-500/60"}`} />
              <span className="font-semibold whitespace-nowrap">{p.era.split("–")[0].trim()}</span>
              <span className="text-[11px] opacity-75 hidden md:inline whitespace-nowrap">• {p.name.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
