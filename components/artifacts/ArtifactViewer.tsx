"use client";

import React, { useState } from "react";
import { Artifact } from "@/types/artifact";
import ArtifactHotspots from "./ArtifactHotspots";
import { ZoomIn, ZoomOut, RotateCcw, Sparkles, ShieldCheck } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

interface ArtifactViewerProps {
  artifact: Artifact;
  onOpen3D?: () => void;
}

export default function ArtifactViewer({ artifact, onOpen3D }: ArtifactViewerProps) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imageError, setImageError] = useState(false);

  const handleZoomIn = () => {
    soundSynth.playClick();
    setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    soundSynth.playClick();
    setZoomLevel((prev) => Math.max(prev - 0.25, 0.8));
  };

  const handleResetZoom = () => {
    soundSynth.playClick();
    setZoomLevel(1);
  };

  const is3DAvailable = artifact.id === "chola-nataraja";

  // Use high-resolution image when user zooms in past 1.25x
  const currentImgSrc = imageError
    ? artifact.fallbackImage || artifact.image
    : zoomLevel > 1.25 && artifact.highResolutionImage
    ? artifact.highResolutionImage
    : artifact.image;

  return (
    <div className="relative rounded-xl border border-stone-800 bg-[#0c0c0f] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)] group">
      {/* Top Bar: Era Accession Banner & Authenticity Badge */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-3 sm:p-4 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-wider text-amber-200/90 uppercase font-semibold truncate">
            {artifact.periodName}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400/90 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 shrink-0">
            <ShieldCheck className="w-3 h-3" />
            <span>REAL ARTIFACT PHOTO</span>
          </span>
        </div>

        {/* 3D Viewer Prompt if Nataraja with 40px+ touch target */}
        {is3DAvailable && (
          <button
            onClick={() => {
              soundSynth.playClick();
              if (onOpen3D) onOpen3D();
              else {
                const el = document.getElementById("hero-3d");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="pointer-events-auto min-h-[40px] px-3 py-1.5 rounded-full border border-amber-400/80 bg-amber-950/70 text-amber-300 hover:bg-amber-900/60 hover:scale-105 text-xs font-mono tracking-wider transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
            <span className="hidden xs:inline">DIGITAL 3D MODEL</span>
            <span className="xs:hidden font-bold">3D</span>
          </button>
        )}
      </div>

      {/* Main Visual Display Container with Hotspots */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] max-h-[500px] sm:max-h-[620px] flex items-center justify-center p-3 sm:p-8 overflow-hidden bg-[#09090b]">
        {/* Scaling Wrapper for Zoom */}
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Authentic Artifact Photograph */}
          <div className="relative w-full h-full max-w-[540px] flex items-center justify-center">
            <img
              src={currentImgSrc}
              alt={artifact.name}
              onError={() => setImageError(true)}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] select-none rounded"
              draggable={false}
            />

            {/* Hotspots Overlay */}
            <ArtifactHotspots hotspots={artifact.hotspots} />
          </div>
        </div>

        {/* Zoom & Inspection Controls with 40px touch targets */}
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 flex items-center gap-1 bg-black/85 backdrop-blur-sm border border-stone-800 rounded-full p-1 shadow-lg">
          <button
            onClick={handleZoomIn}
            className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-stone-800 text-stone-300 hover:text-amber-300 transition-colors focus:outline-none"
            title="Zoom In"
            aria-label="Zoom in on artifact"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-stone-800 text-stone-300 hover:text-amber-300 transition-colors focus:outline-none"
            title="Zoom Out"
            aria-label="Zoom out on artifact"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-stone-800 text-stone-300 hover:text-amber-300 transition-colors focus:outline-none"
            title="Reset Zoom"
            aria-label="Reset zoom level"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom Level Indicator */}
        {zoomLevel !== 1 && (
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 px-2.5 py-1 rounded bg-black/85 border border-stone-800 font-mono text-[10px] text-amber-400 flex items-center gap-1.5">
            <span>{Math.round(zoomLevel * 100)}% ZOOM</span>
            {zoomLevel > 1.25 && artifact.highResolutionImage && (
              <span className="text-emerald-400 hidden xs:inline">• HIGH-RES</span>
            )}
          </div>
        )}
      </div>

      {/* Caption & Institutional Attribution Bar */}
      <div className="border-t border-stone-800/80 bg-[#09090c] px-4 sm:px-5 py-3.5 space-y-1.5 text-xs font-mono text-stone-400">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
          <div>
            <span className="text-stone-200 font-serif font-semibold text-sm block sm:inline">{artifact.name}</span>
            <span className="text-stone-400 text-[11px] block">{artifact.currentLocation}</span>
          </div>
          <div className="text-[11px] text-amber-400/90 sm:text-right">
            <span>{artifact.dimensions}</span>
          </div>
        </div>

        {/* Institutional Provenance & License Tag */}
        {artifact.source && (
          <div className="pt-2 border-t border-stone-900 flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-stone-500">
            <span className="truncate max-w-[240px] sm:max-w-none">Image Source: {artifact.source.attribution}</span>
            <span className="text-amber-400/70 bg-stone-900 px-1.5 py-0.5 rounded border border-stone-800 shrink-0">
              {artifact.source.license}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
