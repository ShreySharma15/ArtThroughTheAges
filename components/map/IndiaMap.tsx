"use client";

import React, { useState } from "react";
import { locations, ArchaeologicalLocation } from "@/data/locations";
import { MapPin, Compass, Landmark, ExternalLink, Waves } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

// Helper for deterministic edge-aware label placement to prevent clipping outside map container
function getPinLabelClasses(locId: string, x: number, y: number) {
  if (locId === "mohenjo-daro" || x < 15) {
    // Left border: push label safely to the right
    return "left-full top-1/2 -translate-y-1/2 ml-2";
  }
  if (locId === "travancore" || y > 85) {
    // Bottom border: push label safely above
    return "bottom-full left-1/2 -translate-x-1/2 mb-2";
  }
  if (x > 85) {
    // Right border: push label safely to the left
    return "right-full top-1/2 -translate-y-1/2 mr-2";
  }
  if (y < 15) {
    // Top border: push label safely below
    return "top-full left-1/2 -translate-x-1/2 mt-2";
  }
  // Default placement below marker
  return "top-full left-1/2 -translate-x-1/2 mt-1.5";
}

export default function IndiaMap() {
  const [selectedLocation, setSelectedLocation] = useState<ArchaeologicalLocation>(locations[0]);

  const handleSelectSite = (loc: ArchaeologicalLocation) => {
    soundSynth.playClick();
    setSelectedLocation(loc);
  };

  const handleJumpToPeriod = (loc: ArchaeologicalLocation) => {
    soundSynth.playBronzeChime(320);
    const periodMap: Record<string, string> = {
      "dancing-girl": "indus-valley",
      "lion-capital": "mauryan",
      "gupta-buddha": "gupta",
      "khajuraho-sculpture": "medieval-temple",
      "chola-nataraja": "chola",
      "mughal-miniature": "mughal",
      "raja-ravi-varma": "colonial-modern",
    };
    const periodId = periodMap[loc.artifactId] || "indus-valley";
    const el = document.getElementById(`period-${periodId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="map" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
          <Landmark className="w-3.5 h-3.5 text-amber-400" />
          <span>Archaeological Cartography</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-amber-100 tracking-wider">
          Sacred Geography & River Basins
        </h2>
        <p className="font-editorial text-sm sm:text-lg text-stone-300 leading-relaxed max-w-2xl mx-auto">
          Where did this art arise? Trace the authentic historical river valleys—from the Indus and Ganga to the Kaveri—where dynasties
          sculpted stone and cast sacred bronze.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Real Geographically Accurate Map Container */}
        <div className="lg:col-span-7 bg-[#08080b] border border-stone-800 rounded-2xl p-3 sm:p-6 relative overflow-hidden shadow-[0_10px_45px_rgba(0,0,0,0.85)] flex flex-col justify-between">
          {/* Map Top Bar with Responsive Wrapping */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-stone-800/80 pb-3 mb-3 gap-1.5 text-xs font-mono">
            <span className="text-stone-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="tracking-wider uppercase text-[11px] sm:text-xs">SUB-CONTINENTAL ARCHIVE</span>
            </span>
            <span className="text-amber-400/90 text-[10px] sm:text-[11px]">SELECT A PIN TO INSPECT</span>
          </div>

          {/* Real India Map Stage with Exact Equirectangular Aspect Ratio (1500 / 1615 = 0.9288) */}
          <div className="relative w-full aspect-[1500/1615] max-h-[640px] mx-auto rounded-xl overflow-hidden bg-[#07070a] border border-stone-900 shadow-inner">
            {/* Real Geographically Accurate India & Subcontinent Vector Map */}
            <img
              src="/images/map/india-map.svg"
              alt="Geographically accurate historical map of India showing ancient river basins"
              className="w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(0,0,0,0.9)] select-none pointer-events-none"
              draggable={false}
            />

            {/* Interactive Archaeological Site Pins Overlaid on Real Projected Coordinates */}
            {locations.map((loc) => {
              const isSelected = selectedLocation.id === loc.id;
              const labelPlacementClass = getPinLabelClasses(
                loc.id,
                loc.coordinates.svgX,
                loc.coordinates.svgY
              );

              return (
                <div
                  key={loc.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  style={{
                    left: `${loc.coordinates.svgX}%`,
                    top: `${loc.coordinates.svgY}%`,
                  }}
                >
                  {/* Minimum 44px x 44px touch target wrapper button */}
                  <button
                    onClick={() => handleSelectSite(loc)}
                    className="relative w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none group"
                    title={`${loc.name} (${loc.coordinates.lat.toFixed(2)}°N, ${loc.coordinates.lng.toFixed(2)}°E)`}
                    aria-label={`Inspect ${loc.name}`}
                  >
                    {/* Outer Pulsing Radar Ping */}
                    <span
                      className={`absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full transition-all pointer-events-none ${
                        isSelected
                          ? "bg-amber-400 animate-ping opacity-70"
                          : "bg-amber-500/20 group-hover:animate-ping opacity-40"
                      }`}
                    />

                    {/* Marker Pin Ring (Visual Node) */}
                    <span
                      className={`relative flex items-center justify-center rounded-full border-2 transition-all duration-300 pointer-events-none ${
                        isSelected
                          ? "w-7 h-7 sm:w-8 sm:h-8 bg-amber-400 border-white text-black font-bold scale-110 shadow-[0_0_20px_#ffb703]"
                          : "w-5 h-5 sm:w-6 sm:h-6 bg-[#0c0c10] border-amber-400/90 text-amber-300 group-hover:scale-125 shadow-[0_0_12px_rgba(212,175,55,0.6)]"
                      }`}
                    >
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>

                    {/* Edge-Aware Pin Location Label */}
                    <span
                      className={`absolute whitespace-nowrap transition-all duration-200 pointer-events-none ${labelPlacementClass} ${
                        isSelected
                          ? "bg-amber-400 text-black font-bold shadow-lg border border-amber-300 px-2 py-0.5 rounded text-[10px] sm:text-xs z-30"
                          : "bg-black/90 text-stone-300 border border-stone-800 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-mono opacity-85 group-hover:opacity-100 group-hover:border-amber-400/50 group-hover:text-amber-200 z-20"
                      }`}
                    >
                      {loc.name.split("&")[0].trim()}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Map Source Footnote */}
          <div className="mt-3 pt-2.5 border-t border-stone-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-[10px] font-mono text-stone-500">
            <span>Projection: Equirectangular • Real Subcontinental Geodata</span>
            <span className="text-stone-400">Natural Earth / Wikimedia (CC BY-SA 3.0)</span>
          </div>
        </div>

        {/* Right: Selected Archaeological Site Dossier */}
        <div className="lg:col-span-5 bg-[#0e0e12] border border-stone-800 rounded-2xl p-5 sm:p-8 space-y-6 shadow-[0_10px_35px_rgba(0,0,0,0.7)]">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-amber-400 mb-1">
              <span>{selectedLocation.era}</span>
              <span className="bg-stone-900 px-2 py-0.5 rounded border border-stone-800 text-[11px]">
                {selectedLocation.coordinates.lat.toFixed(2)}° N, {selectedLocation.coordinates.lng.toFixed(2)}° E
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-3xl font-bold text-amber-100">
              {selectedLocation.name}
            </h3>
            <span className="text-xs font-editorial text-amber-300/80 block mt-1">
              {selectedLocation.stateOrRegion}
            </span>
          </div>

          <div className="space-y-3 text-xs font-mono border-y border-stone-800 py-4">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5 text-blue-400" />
                <span>RIVER BASIN</span>
              </span>
              <span className="text-amber-300 font-semibold">{selectedLocation.riverBasin}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-400">ASSOCIATED PERIOD</span>
              <span className="text-stone-200">{selectedLocation.historicalPeriod}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-400">KEY MASTERPIECE</span>
              <span className="text-amber-200 font-semibold">{selectedLocation.artifactName}</span>
            </div>
          </div>

          <p className="font-editorial text-sm sm:text-base text-stone-300 leading-relaxed">
            {selectedLocation.significance}
          </p>

          <div className="p-3 bg-stone-900/60 rounded border-l-2 border-amber-500 text-xs text-stone-400">
            <span className="font-semibold text-stone-300">Excavation & Heritage: </span>
            {selectedLocation.excavationOrHeritageNotes}
          </div>

          {/* Jump to Era Button with 44px min height */}
          <button
            onClick={() => handleJumpToPeriod(selectedLocation)}
            className="w-full min-h-[44px] py-3.5 rounded-full border border-amber-500/50 bg-amber-950/30 hover:bg-amber-900/40 text-amber-200 font-mono text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 group shadow-lg focus:outline-none focus:ring-1 focus:ring-amber-400"
          >
            <span>VIEW ARTIFACT IN EXHIBITION</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
