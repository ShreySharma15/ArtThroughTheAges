"use client";

import React, { useState, useEffect } from "react";
import { periods } from "@/data/periods";
import { artifacts } from "@/data/artifacts";
import PeriodSection from "./PeriodSection";
import EraQuickJump from "./EraQuickJump";
import { soundSynth } from "@/lib/soundEffects";
import { Compass } from "lucide-react";

interface TimelineProps {
  onPeriodChange?: (periodName: string, yearLabel: string) => void;
}

export default function Timeline({ onPeriodChange }: TimelineProps) {
  const [activePeriodId, setActivePeriodId] = useState(periods[0].id);

  const activePeriodIndex = periods.findIndex((p) => p.id === activePeriodId);
  const activePeriod = periods[activePeriodIndex] || periods[0];

  useEffect(() => {
    if (onPeriodChange) {
      onPeriodChange(activePeriod.name, activePeriod.era.split("–")[0].trim());
    }
  }, [activePeriod, onPeriodChange]);

  const handleSelectPeriod = (id: string) => {
    setActivePeriodId(id);
    const targetPeriod = periods.find((p) => p.id === id);
    if (targetPeriod && onPeriodChange) {
      onPeriodChange(targetPeriod.name, targetPeriod.era.split("–")[0].trim());
    }
    const el = document.getElementById(`period-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNextPeriod = () => {
    if (activePeriodIndex < periods.length - 1) {
      const nextP = periods[activePeriodIndex + 1];
      soundSynth.playBronzeChime(300);
      handleSelectPeriod(nextP.id);
    }
  };

  return (
    <section id="timeline" className="relative w-full py-8">
      {/* Quick Jump Floating Rail */}
      <EraQuickJump
        activePeriodId={activePeriodId}
        onSelectPeriod={handleSelectPeriod}
      />

      {/* Timeline Section Intro Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase mb-3">
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          <span>Chronological Exhibition Track</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-amber-100 tracking-wider">
          Journey Through the Millennia
        </h2>
        <p className="mt-2 text-stone-400 font-editorial text-base sm:text-lg max-w-2xl mx-auto">
          Explore seven transformative eras of Indian civilization. Scroll through time or jump directly to an epoch above.
        </p>

        {/* Global Progress Bar Across 7 Eras */}
        <div className="mt-8 max-w-xl mx-auto">
          <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 mb-1.5">
            <span>2500 BCE (INDUS)</span>
            <span className="text-amber-300 font-semibold">EPOCH {activePeriodIndex + 1} OF 7</span>
            <span>PRESENT (MODERN)</span>
          </div>
          <div className="w-full h-1.5 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
            <div
              className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300 transition-all duration-500 ease-out"
              style={{ width: `${((activePeriodIndex + 1) / periods.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chronological Period Sections */}
      <div className="divide-y divide-stone-900/40">
        {periods.map((period, index) => {
          const artifact =
            artifacts.find((a) => a.periodId === period.id) || artifacts[0];
          const isLast = index === periods.length - 1;

          return (
            <PeriodSection
              key={period.id}
              period={period}
              artifact={artifact}
              onNextPeriod={handleNextPeriod}
              isLastPeriod={isLast}
              onOpen3D={() => {
                const el = document.getElementById("hero-3d");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
