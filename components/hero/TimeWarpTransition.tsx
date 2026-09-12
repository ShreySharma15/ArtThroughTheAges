"use client";

import React, { useState, useEffect } from "react";
import { soundSynth } from "@/lib/soundEffects";

interface TimeWarpProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function TimeWarpTransition({ isActive, onComplete }: TimeWarpProps) {
  const [currentYearText, setCurrentYearText] = useState("PRESENT DAY (2026 CE)");
  const [eraLabel, setEraLabel] = useState("Modernity");
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (!isActive) return;

    soundSynth.playBronzeChime(220);

    const steps = [
      { text: "1850 CE", label: "Colonial Awakening • Raja Ravi Varma", delay: 200 },
      { text: "1526 CE", label: "Mughal Empire • Imperial Atelier", delay: 500 },
      { text: "1000 CE", label: "Imperial Chola Dynasty • Nataraja Bronzes", delay: 850 },
      { text: "475 CE", label: "Gupta Classical Golden Age • Sarnath Buddha", delay: 1200 },
      { text: "250 BCE", label: "Mauryan Empire • Ashoka Pillar", delay: 1550 },
      { text: "2300 BCE", label: "Indus Valley Civilization • Dancing Girl", delay: 1900 },
    ];

    const timeouts: NodeJS.Timeout[] = [];

    steps.forEach((step) => {
      const t = setTimeout(() => {
        setCurrentYearText(step.text);
        setEraLabel(step.label);
        soundSynth.playClick();
      }, step.delay);
      timeouts.push(t);
    });

    // Fade out and trigger onComplete
    const finishTimeout = setTimeout(() => {
      setOpacity(0);
      setTimeout(() => {
        onComplete();
      }, 400);
    }, 2400);
    timeouts.push(finishTimeout);

    return () => {
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070608] text-center px-4 transition-opacity duration-500 overflow-hidden"
      style={{ opacity }}
    >
      {/* Background Radial Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[280px] h-[280px] md:w-[600px] md:h-[600px] rounded-full border border-amber-500/20 animate-ping opacity-30 max-w-[90vw] max-h-[90vw]" />
        <div className="w-[180px] h-[180px] md:w-[400px] md:h-[400px] rounded-full border border-amber-400/30 animate-pulse max-w-[70vw] max-h-[70vw]" />
      </div>

      <div className="relative z-10 max-w-xl mx-auto w-full px-2">
        <span className="text-[10px] md:text-sm font-mono tracking-[0.25em] sm:tracking-[0.4em] text-amber-400/80 uppercase block mb-3">
          TRAVELLING BACK IN TIME
        </span>

        {/* Rapid Rewinding Year Text */}
        <h2 className="text-[clamp(1.75rem,7vw,4.5rem)] font-display font-bold text-amber-100 tracking-wider transition-all duration-150 gold-glow leading-tight">
          {currentYearText}
        </h2>

        {/* Era Tagline */}
        <p className="mt-3 text-sm md:text-lg text-amber-200/90 font-editorial tracking-wide transition-all duration-150 px-2">
          {eraLabel}
        </p>

        {/* Progress Line */}
        <div className="mt-6 sm:mt-8 w-36 sm:w-48 h-[2px] bg-stone-800 mx-auto overflow-hidden rounded">
          <div className="w-full h-full bg-amber-400 animate-[pulse_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
