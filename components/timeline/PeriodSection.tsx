"use client";

import React from "react";
import { Period } from "@/types/period";
import { Artifact } from "@/types/artifact";
import ArtifactViewer from "../artifacts/ArtifactViewer";
import ArtifactMetadata from "../artifacts/ArtifactMetadata";
import ArtifactDetails from "../artifacts/ArtifactDetails";
import { CheckCircle2, ChevronRight } from "lucide-react";

interface PeriodSectionProps {
  period: Period;
  artifact: Artifact;
  onOpen3D?: () => void;
  onNextPeriod?: () => void;
  isLastPeriod?: boolean;
}

export default function PeriodSection({
  period,
  artifact,
  onOpen3D,
  onNextPeriod,
  isLastPeriod,
}: PeriodSectionProps) {
  return (
    <article
      id={`period-${period.id}`}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-28 sm:scroll-mt-36 overflow-hidden"
    >
      {/* Background Era Numbering Watermark */}
      <div className="absolute top-4 sm:top-8 right-4 sm:right-6 text-6xl sm:text-8xl lg:text-9xl font-display font-black text-stone-900/30 pointer-events-none select-none max-w-[40vw] overflow-hidden">
        0{period.order}
      </div>

      {/* Period Header */}
      <div className="relative z-10 max-w-4xl mb-8 sm:mb-12 space-y-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="px-3 py-1 rounded-full border border-amber-500/40 bg-amber-950/20 text-amber-300 font-mono text-xs tracking-wider sm:tracking-widest uppercase">
            {period.era}
          </span>
          <span className="text-stone-500 font-mono text-[11px] sm:text-xs">
            EPOCH {period.order} OF 7 • {period.duration}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-amber-100 tracking-wider">
          {period.name}
        </h3>

        {period.sanskritOrHindiName && (
          <p className="font-editorial text-base sm:text-xl text-amber-300/80 italic">
            {period.sanskritOrHindiName}
          </p>
        )}

        <p className="font-editorial text-sm sm:text-lg text-stone-300 leading-relaxed max-w-3xl">
          {period.summary}
        </p>

        {/* 4 Artistic Hallmarks List */}
        <div className="pt-2 sm:pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-3xl">
          {period.artisticHallmarks.map((hallmark, i) => (
            <div key={i} className="flex items-start gap-2 text-xs font-mono text-stone-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{hallmark}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Exhibition Stage: Stacks cleanly on mobile, side-by-side on lg+ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left / Middle: Interactive Artwork Viewer & Plaque */}
        <div className="lg:col-span-6 space-y-6">
          <ArtifactViewer artifact={artifact} onOpen3D={onOpen3D} />
          <ArtifactMetadata artifact={artifact} />
        </div>

        {/* Right: Progressive Disclosure Scholarly Tabs & Navigation */}
        <div className="lg:col-span-6 space-y-6">
          <ArtifactDetails artifact={artifact} />

          {/* Era Milestone Transition Action */}
          {!isLastPeriod && onNextPeriod && (
            <div className="p-4 sm:p-5 rounded-xl bg-[#0e0e12] border border-stone-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-stone-400 uppercase block">
                  CHRONOLOGICAL CONTINUATION
                </span>
                <span className="text-sm font-display text-amber-200">
                  Advance to Next Historical Era
                </span>
              </div>
              <button
                onClick={onNextPeriod}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-full border border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/50 text-amber-300 text-xs font-mono flex items-center justify-center gap-1.5 transition-all group focus:outline-none focus:ring-1 focus:ring-amber-400"
              >
                <span>NEXT PERIOD</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Hairline Divider between periods */}
      <div className="mt-16 sm:mt-20 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-800 to-transparent" />
    </article>
  );
}
