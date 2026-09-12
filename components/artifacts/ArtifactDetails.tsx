"use client";

import React, { useState } from "react";
import { Artifact } from "@/types/artifact";
import { BookOpen, Sparkles, Wrench, Eye, FileText } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

interface ArtifactDetailsProps {
  artifact: Artifact;
}

export default function ArtifactDetails({ artifact }: ArtifactDetailsProps) {
  const [activeTab, setActiveTab] = useState<"context" | "technique" | "symbolism" | "curator">("context");

  const tabs = [
    { id: "context", label: "Historical Context", mobileLabel: "Context", icon: BookOpen },
    { id: "technique", label: "Artistic Technique", mobileLabel: "Technique", icon: Wrench },
    { id: "symbolism", label: "Iconography & Symbolism", mobileLabel: "Symbolism", icon: Eye },
    { id: "curator", label: "Curatorial Notes", mobileLabel: "Curator", icon: Sparkles },
  ] as const;

  const handleTabChange = (tabId: typeof activeTab) => {
    soundSynth.playClick();
    setActiveTab(tabId);
  };

  return (
    <div className="bg-[#0e0e12] border border-stone-800/90 rounded-xl p-4 sm:p-6 space-y-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      {/* Scrollable Tab Selectors with Responsive Touch Targets */}
      <div
        className="flex items-center gap-1.5 sm:gap-2 border-b border-stone-800 pb-3 overflow-x-auto no-scrollbar scroll-smooth"
        style={{ WebkitOverflowScrolling: "touch" }}
        role="tablist"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all duration-200 flex items-center gap-1.5 shrink-0 focus:outline-none focus:ring-1 focus:ring-amber-400 ${
                isActive
                  ? "border border-amber-500/50 bg-amber-950/40 text-amber-200 font-semibold shadow-[0_0_10px_rgba(212,175,55,0.2)]"
                  : "text-stone-400 hover:text-stone-200 hover:bg-stone-900/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.mobileLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="min-h-[140px] text-stone-300">
        {activeTab === "context" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div>
              <h4 className="text-xs font-mono tracking-widest text-amber-400 uppercase mb-1">
                The Era & Its World
              </h4>
              <p className="font-editorial text-sm sm:text-lg leading-relaxed text-stone-300">
                {artifact.historicalContext}
              </p>
            </div>
            <div className="p-3 bg-stone-900/60 rounded-lg border-l-2 border-amber-500 text-xs text-stone-400 italic">
              <span className="font-semibold text-stone-300 not-italic">Significance: </span>
              {artifact.significance}
            </div>
          </div>
        )}

        {activeTab === "technique" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div>
              <h4 className="text-xs font-mono tracking-widest text-amber-400 uppercase mb-1">
                Metallurgy & Craftsmanship
              </h4>
              <p className="font-editorial text-sm sm:text-lg leading-relaxed text-stone-300">
                {artifact.techniqueDetails}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono bg-stone-900/40 p-3 rounded-lg border border-stone-800">
              <div>
                <span className="text-stone-400 block text-[10px] uppercase">Primary Medium</span>
                <span className="text-amber-200 font-semibold">{artifact.material}</span>
              </div>
              <div>
                <span className="text-stone-400 block text-[10px] uppercase">Manufacturing Canon</span>
                <span className="text-stone-300 font-semibold">{artifact.technique}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "symbolism" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div>
              <h4 className="text-xs font-mono tracking-widest text-amber-400 uppercase mb-1">
                Iconography & Philosophical Meaning
              </h4>
              <p className="font-editorial text-sm sm:text-lg leading-relaxed text-stone-300">
                {artifact.symbolism}
              </p>
            </div>
            {artifact.hotspots && artifact.hotspots.length > 0 && (
              <div className="text-xs font-mono text-amber-300/80 flex items-center gap-2 pt-2 border-t border-stone-800">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  {artifact.hotspots.length} interactive hotspots available on the visual viewer. Tap any numbered pin to inspect.
                </span>
              </div>
            )}
          </div>
        )}

        {activeTab === "curator" && (
          <div className="space-y-3 animate-in fade-in duration-300">
            <h4 className="text-xs font-mono tracking-widest text-amber-400 uppercase mb-1 flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Curatorial Observations</span>
            </h4>
            <p className="font-editorial text-sm sm:text-lg leading-relaxed text-stone-300">
              {artifact.curatorNotes}
            </p>
            <div className="mt-4 p-3 rounded-lg bg-amber-950/20 border border-amber-500/20 text-xs font-mono text-amber-300/90 flex flex-wrap items-center justify-between gap-2">
              <span>Catalog Reference: {artifact.accessionNumber}</span>
              <span className="text-stone-400">{artifact.location}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
