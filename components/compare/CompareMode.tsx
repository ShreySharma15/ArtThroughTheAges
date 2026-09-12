"use client";

import React, { useState } from "react";
import { artifacts } from "@/data/artifacts";
import { Artifact } from "@/types/artifact";
import { Scale, ArrowRightLeft, Sparkles } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

export default function CompareMode() {
  const [artifactAId, setArtifactAId] = useState<string>("dancing-girl");
  const [artifactBId, setArtifactBId] = useState<string>("chola-nataraja");

  const artifactA = artifacts.find((a) => a.id === artifactAId) || artifacts[0];
  const artifactB = artifacts.find((a) => a.id === artifactBId) || artifacts[4];

  // Calculate year gap
  const yearGap = Math.abs(artifactA.circaYear - artifactB.circaYear);

  const handleSelectA = (id: string) => {
    soundSynth.playClick();
    setArtifactAId(id);
  };

  const handleSelectB = (id: string) => {
    soundSynth.playClick();
    setArtifactBId(id);
  };

  const handleSwap = () => {
    soundSynth.playClick();
    setArtifactAId(artifactBId);
    setArtifactBId(artifactAId);
  };

  // Generate dynamic curatorial synthesis
  const getComparativeInsight = (a: Artifact, b: Artifact): string => {
    if (
      (a.id === "dancing-girl" && b.id === "chola-nataraja") ||
      (b.id === "dancing-girl" && a.id === "chola-nataraja")
    ) {
      return "Despite being separated by over 3,300 years, both the Indus Dancing Girl and the Chola Nataraja represent the zenith of lost-wax bronze casting (cire perdue / Madhuchehishtavidhana). While the Dancing Girl celebrates secular human poise and urban confidence in a Bronze Age metropolis, the Nataraja sublimates bodily movement into a cosmic theological diagram of eternal creation and dissolution.";
    }

    if (
      (a.id === "lion-capital" && b.id === "gupta-buddha") ||
      (b.id === "lion-capital" && a.id === "gupta-buddha")
    ) {
      return "Both sculpted from fine Chunar sandstone in the sacred Deer Park at Sarnath, these works mark the evolution from Mauryan imperial moral proclamation (the Lion's Roar of Dharma) to the Gupta classical ideal of inner contemplative stillness (the meditative turning of the Wheel).";
    }

    return `Comparing the ${a.periodName} (${a.date}) with the ${b.periodName} (${b.date}) reveals how Indian sculptors and painters continually re-engineered sacred geometry, metallurgy, and philosophical ideals across ${yearGap.toLocaleString()} years of unbroken civilizational creativity.`;
  };

  return (
    <section id="compare" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
          <Scale className="w-3.5 h-3.5 text-amber-400" />
          <span>Curatorial Comparative Analysis</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-amber-100 tracking-wider">
          Cross-Millennial Comparison
        </h2>
        <p className="font-editorial text-sm sm:text-lg text-stone-300 leading-relaxed max-w-2xl mx-auto">
          Select any two masterworks to analyze metallurgical continuity, spiritual purpose, and aesthetic divergence
          across 5,000 years.
        </p>
      </div>

      {/* Artifact Selection Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-center mb-8 sm:mb-10">
        {/* Selector A */}
        <div className="lg:col-span-5 space-y-1.5">
          <label className="block text-[11px] sm:text-xs font-mono text-amber-400 uppercase tracking-wider">
            Artifact I (Reference)
          </label>
          <select
            value={artifactAId}
            onChange={(e) => handleSelectA(e.target.value)}
            className="w-full min-h-[44px] bg-[#121216] border border-amber-500/40 rounded-xl p-3 text-amber-200 font-display text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-400"
          >
            {artifacts.map((a) => (
              <option key={a.id} value={a.id} disabled={a.id === artifactBId}>
                {a.name} ({a.date})
              </option>
            ))}
          </select>
        </div>

        {/* Swap Action Center with 44px touch target */}
        <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center pt-2 lg:pt-6 gap-2">
          <button
            onClick={handleSwap}
            className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-amber-500/40 bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 hover:rotate-180 transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-amber-400"
            title="Swap artifacts"
            aria-label="Swap artifacts"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
          <span className="text-[10px] font-mono text-stone-500 uppercase">
            Δ {yearGap.toLocaleString()} YRS
          </span>
        </div>

        {/* Selector B */}
        <div className="lg:col-span-5 space-y-1.5">
          <label className="block text-[11px] sm:text-xs font-mono text-amber-400 uppercase tracking-wider">
            Artifact II (Comparison)
          </label>
          <select
            value={artifactBId}
            onChange={(e) => handleSelectB(e.target.value)}
            className="w-full min-h-[44px] bg-[#121216] border border-amber-500/40 rounded-xl p-3 text-amber-200 font-display text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-400"
          >
            {artifacts.map((b) => (
              <option key={b.id} value={b.id} disabled={b.id === artifactAId}>
                {b.name} ({b.date})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Curatorial Synthesis Banner */}
      <div className="mb-8 sm:mb-10 p-4 sm:p-6 rounded-xl bg-[#121216] border border-amber-500/30 text-stone-300 space-y-2 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="uppercase tracking-widest font-semibold">CURATORIAL SYNTHESIS</span>
        </div>
        <p className="font-editorial text-sm sm:text-base leading-relaxed text-amber-100/95">
          {getComparativeInsight(artifactA, artifactB)}
        </p>
      </div>

      {/* Side-by-Side Comparative Cards (Stacks vertically on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Column Artifact A */}
        <div className="bg-[#0b0b0e] border border-stone-800 rounded-xl p-4 sm:p-6 space-y-5 sm:space-y-6 shadow-xl">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center overflow-hidden shrink-0">
              <img src={artifactA.image} alt={artifactA.name} className="max-h-full object-contain p-1" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block truncate">
                {artifactA.periodName}
              </span>
              <h3 className="font-display text-base sm:text-lg font-bold text-stone-100 mt-0.5 truncate">
                {artifactA.name}
              </h3>
              <span className="text-xs font-mono text-stone-400 block">{artifactA.date}</span>
            </div>
          </div>

          <div className="space-y-2.5 sm:space-y-3 text-xs font-mono">
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Material & Metallurgy</span>
              <span className="text-amber-200 font-semibold">{artifactA.material}</span>
            </div>
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Artistic Technique</span>
              <span className="text-stone-200 font-semibold">{artifactA.technique}</span>
            </div>
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Spiritual / Civic Purpose</span>
              <span className="text-stone-300 font-sans text-xs sm:text-sm">{artifactA.comparisonPoints?.purpose}</span>
            </div>
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Patronage</span>
              <span className="text-stone-300 font-sans text-xs sm:text-sm">{artifactA.comparisonPoints?.patronage}</span>
            </div>
          </div>
        </div>

        {/* Column Artifact B */}
        <div className="bg-[#0b0b0e] border border-stone-800 rounded-xl p-4 sm:p-6 space-y-5 sm:space-y-6 shadow-xl">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center overflow-hidden shrink-0">
              <img src={artifactB.image} alt={artifactB.name} className="max-h-full object-contain p-1" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block truncate">
                {artifactB.periodName}
              </span>
              <h3 className="font-display text-base sm:text-lg font-bold text-stone-100 mt-0.5 truncate">
                {artifactB.name}
              </h3>
              <span className="text-xs font-mono text-stone-400 block">{artifactB.date}</span>
            </div>
          </div>

          <div className="space-y-2.5 sm:space-y-3 text-xs font-mono">
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Material & Metallurgy</span>
              <span className="text-amber-200 font-semibold">{artifactB.material}</span>
            </div>
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Artistic Technique</span>
              <span className="text-stone-200 font-semibold">{artifactB.technique}</span>
            </div>
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Spiritual / Civic Purpose</span>
              <span className="text-stone-300 font-sans text-xs sm:text-sm">{artifactB.comparisonPoints?.purpose}</span>
            </div>
            <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Patronage</span>
              <span className="text-stone-300 font-sans text-xs sm:text-sm">{artifactB.comparisonPoints?.patronage}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
