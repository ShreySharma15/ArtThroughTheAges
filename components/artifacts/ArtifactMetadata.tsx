import React from "react";
import { Artifact } from "@/types/artifact";
import { Landmark, MapPin, Layers, Calendar, Maximize2, ShieldCheck, ExternalLink } from "lucide-react";

interface ArtifactMetadataProps {
  artifact: Artifact;
}

export default function ArtifactMetadata({ artifact }: ArtifactMetadataProps) {
  return (
    <div className="bg-[#101014] border border-stone-800 rounded-xl p-4 sm:p-5 font-mono text-xs space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
      {/* Museum Header with Responsive Wrapping */}
      <div className="flex flex-wrap items-center justify-between border-b border-stone-800 pb-3 gap-2">
        <span className="text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-amber-500 font-semibold uppercase flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>MUSEUM ACCESSION PLAQUE</span>
        </span>
        <span className="text-stone-300 text-[10px] bg-stone-900 px-2 py-0.5 rounded border border-stone-800 font-bold">
          {artifact.accessionNumber}
        </span>
      </div>

      {/* Grid of Attributes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-stone-300">
        {/* Date / Era */}
        <div className="flex items-start gap-2.5">
          <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Date & Period</span>
            <span className="font-semibold text-amber-200">{artifact.date}</span>
            <span className="text-[11px] text-stone-400 block font-editorial">{artifact.periodName}</span>
          </div>
        </div>

        {/* Material & Technique */}
        <div className="flex items-start gap-2.5">
          <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Medium & Technique</span>
            <span className="font-semibold text-stone-200">{artifact.material}</span>
            <span className="text-[11px] text-stone-400 block">{artifact.technique}</span>
          </div>
        </div>

        {/* Discovery Origin */}
        <div className="flex items-start gap-2.5">
          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Excavation / Origin</span>
            <span className="font-medium text-stone-200">{artifact.location}</span>
          </div>
        </div>

        {/* Current Preserving Institution */}
        <div className="flex items-start gap-2.5">
          <Landmark className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Preserving Institution</span>
            <span className="font-medium text-amber-300/90">{artifact.currentLocation}</span>
          </div>
        </div>
      </div>

      {/* Dimensions footer */}
      {artifact.dimensions && (
        <div className="pt-2 border-t border-stone-900 flex flex-wrap items-center justify-between gap-1 text-[11px] text-stone-400">
          <span className="flex items-center gap-1.5">
            <Maximize2 className="w-3 h-3 text-stone-500 shrink-0" />
            <span>Dimensions:</span>
          </span>
          <span className="text-stone-300 font-sans">{artifact.dimensions}</span>
        </div>
      )}

      {/* Institutional Provenance & License Record (Unobtrusive) */}
      {artifact.source && (
        <div className="pt-2.5 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] text-stone-400">
          <div className="flex items-center gap-1.5 truncate max-w-[200px] sm:max-w-[320px]">
            <span className="text-amber-500/90 font-semibold uppercase tracking-wider shrink-0">Source:</span>
            <span className="text-stone-300 truncate" title={artifact.source.attribution}>
              {artifact.source.attribution}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="bg-stone-900 border border-stone-800 px-1.5 py-0.5 rounded text-amber-300/80 font-mono">
              {artifact.source.license}
            </span>
            {artifact.source.url && (
              <a
                href={artifact.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-amber-300 inline-flex items-center gap-1 transition-colors focus:outline-none"
                title="View institutional catalog record"
              >
                <span>Record</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
