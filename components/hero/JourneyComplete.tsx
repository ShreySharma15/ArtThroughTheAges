"use client";

import React from "react";
import { periods } from "@/data/periods";
import { RotateCcw, Sparkles, BookOpen } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

export default function JourneyComplete() {
  const handleRestart = () => {
    soundSynth.playBronzeChime(260);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>5,000 Years Concluded</span>
        </div>

        <h2 className="font-display text-[clamp(1.6rem,5.5vw,3.5rem)] font-bold text-amber-100 tracking-wider gold-glow uppercase leading-tight">
          Your Journey Through Indian Art History Is Complete
        </h2>

        <p className="font-editorial text-base sm:text-2xl text-stone-300 italic max-w-2xl mx-auto leading-relaxed">
          &ldquo;From the Bronze Age clay of the Indus to the sublime lost-wax bronzes of the Cholas and modern canvases,
          India&apos;s artistic legacy remains an unbroken living river.&rdquo;
        </p>

        {/* Compressed Visual Era Strip */}
        <div className="pt-6 pb-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {periods.map((p) => (
            <div
              key={p.id}
              className="p-2.5 rounded-lg bg-[#0e0e12] border border-stone-800 text-center space-y-1 hover:border-amber-500/40 transition-colors"
            >
              <span className="text-[10px] font-mono text-amber-400 block">{p.era.split("–")[0].trim()}</span>
              <span className="font-display text-xs text-stone-200 block truncate">{p.name.split(" ")[0]}</span>
            </div>
          ))}
        </div>

        {/* Actions with 44px min touch target */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <button
            onClick={handleRestart}
            className="w-full sm:w-auto min-h-[44px] px-8 py-3.5 rounded-full border border-amber-400 bg-gradient-to-r from-amber-500/20 via-amber-600/10 to-amber-500/20 text-amber-200 font-display text-xs sm:text-sm tracking-[0.18em] sm:tracking-[0.25em] uppercase hover:scale-105 hover:border-amber-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span>[ EXPLORE AGAIN ]</span>
          </button>
          <a
            href="/explore"
            className="w-full sm:w-auto min-h-[44px] px-6 py-3.5 rounded-full border border-stone-800 hover:border-amber-500/40 text-stone-300 hover:text-amber-200 font-mono text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>BROWSE ALL ARTIFACTS</span>
          </a>
        </div>
      </div>
    </section>
  );
}
