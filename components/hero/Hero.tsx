"use client";

import React, { useState } from "react";
import { ArrowDown, Sparkles, Compass } from "lucide-react";
import TimeWarpTransition from "./TimeWarpTransition";
import { soundSynth } from "@/lib/soundEffects";

interface HeroProps {
  onBeginJourney?: () => void;
}

export default function Hero({ onBeginJourney }: HeroProps) {
  const [isWarping, setIsWarping] = useState(false);

  const handleBeginClick = () => {
    soundSynth.playClick();
    setIsWarping(true);
  };

  const handleWarpComplete = () => {
    setIsWarping(false);
    if (onBeginJourney) {
      onBeginJourney();
    } else {
      const el = document.getElementById("timeline");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <section className="relative min-h-[90vh] sm:min-h-[92vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-24 pb-16">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-gradient-to-br from-amber-500/10 via-amber-900/5 to-transparent blur-3xl pointer-events-none" />

        {/* Decorative Archaic Circular Rings with max-width containment */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 overflow-hidden">
          <div className="w-[320px] sm:w-[500px] md:w-[750px] h-[320px] sm:h-[500px] md:h-[750px] rounded-full border border-amber-500/20 max-w-[95vw] max-h-[95vw]" />
          <div className="absolute w-[240px] sm:w-[350px] md:w-[550px] h-[240px] sm:h-[350px] md:h-[550px] rounded-full border border-amber-500/15 border-dashed max-w-[85vw] max-h-[85vw]" />
        </div>

        {/* Accession & Archival Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-[11px] sm:text-xs font-mono tracking-wider sm:tracking-widest uppercase mb-6 sm:mb-8 animate-fade-in max-w-full truncate">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">Interactive Digital Museum Exhibition</span>
        </div>

        {/* Grand Headline Display: Responsive fluid clamp typography */}
        <div className="space-y-1 sm:space-y-2 max-w-5xl w-full">
          <span className="block font-display text-[clamp(1.75rem,7vw,5rem)] font-light tracking-[0.16em] sm:tracking-[0.25em] text-stone-300/80 uppercase">
            Art
          </span>
          <span className="block font-editorial italic text-[clamp(1.5rem,6vw,4.5rem)] text-amber-400/90 font-light tracking-widest leading-tight">
            Through
          </span>
          <span className="block font-display text-[clamp(1.75rem,7vw,5rem)] font-bold tracking-[0.16em] sm:tracking-[0.25em] text-amber-100 uppercase gold-glow leading-tight">
            The Ages
          </span>
        </div>

        {/* Tagline */}
        <p className="mt-6 sm:mt-8 max-w-2xl text-sm sm:text-lg text-stone-300 font-editorial tracking-wide leading-relaxed px-2">
          A 5,000-year journey through Indian artistic expression. From ancient Bronze Age poise to monumental stone
          sovereignty and cosmic dance.
        </p>

        {/* Begin Journey Action Buttons with min 44px height */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto max-w-md mx-auto">
          <button
            onClick={handleBeginClick}
            className="group relative w-full sm:w-auto min-h-[44px] px-8 py-3.5 rounded-full border border-amber-400/80 bg-gradient-to-r from-amber-500/20 via-amber-600/10 to-amber-500/20 text-amber-200 font-display text-xs sm:text-sm tracking-[0.18em] sm:tracking-[0.25em] uppercase transition-all duration-300 hover:scale-105 hover:border-amber-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] focus:outline-none focus:ring-2 focus:ring-amber-400 flex items-center justify-center"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>[ BEGIN JOURNEY ]</span>
              <Compass className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            </span>
          </button>

          <a
            href="#hero-3d"
            onClick={() => soundSynth.playClick()}
            className="w-full sm:w-auto min-h-[44px] flex items-center justify-center px-6 py-3 rounded-full border border-stone-800 hover:border-amber-500/40 text-stone-400 hover:text-amber-200 text-xs tracking-wider sm:tracking-widest font-mono uppercase transition-colors"
          >
            Explore 3D Nataraja →
          </a>
        </div>

        {/* Curatorial Micro-Badges */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl w-full border-t border-stone-800/80 pt-6 text-center text-xs font-mono text-stone-400">
          <div className="p-2 rounded bg-stone-900/30 sm:bg-transparent border sm:border-0 border-stone-800/60">
            <span className="block text-amber-400 font-bold text-xs sm:text-sm">7 EPOCHS</span>
            <span className="text-[10px] sm:text-[11px] text-stone-500">2500 BCE – Present</span>
          </div>
          <div className="p-2 rounded bg-stone-900/30 sm:bg-transparent border sm:border-0 border-stone-800/60">
            <span className="block text-amber-400 font-bold text-xs sm:text-sm">7 MASTERPIECES</span>
            <span className="text-[10px] sm:text-[11px] text-stone-500">Verified Provenance</span>
          </div>
          <div className="p-2 rounded bg-stone-900/30 sm:bg-transparent border sm:border-0 border-stone-800/60">
            <span className="block text-amber-400 font-bold text-xs sm:text-sm">INTERACTIVE 3D</span>
            <span className="text-[10px] sm:text-[11px] text-stone-500">WebGL PBR Shaders</span>
          </div>
          <div className="p-2 rounded bg-stone-900/30 sm:bg-transparent border sm:border-0 border-stone-800/60">
            <span className="block text-amber-400 font-bold text-xs sm:text-sm">CURATORIAL QUIZ</span>
            <span className="text-[10px] sm:text-[11px] text-stone-500">Connoisseur Cert</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-stone-500">Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
        </div>
      </section>

      {/* Time Warp Transition Overlay */}
      <TimeWarpTransition isActive={isWarping} onComplete={handleWarpComplete} />
    </>
  );
}
