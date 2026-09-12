"use client";

import React, { useSyncExternalStore } from "react";
import { Volume2, VolumeX, Radio } from "lucide-react";
import { soundSynth, ambiencePlayer } from "@/lib/soundEffects";

export default function AudioController() {
  const isMuted = useSyncExternalStore(
    soundSynth.subscribe,
    soundSynth.getSnapshot,
    () => false
  );

  const isAmbienceOn = useSyncExternalStore(
    ambiencePlayer.subscribe,
    ambiencePlayer.getSnapshot,
    () => false
  );

  const toggleMute = () => {
    const nextMuted = !isMuted;
    soundSynth.setMuted(nextMuted);
    if (!nextMuted) {
      soundSynth.playClick();
    }
  };

  const toggleAmbience = async () => {
    // If currently muted, unmute so ambience is audible upon explicit user request
    if (isMuted) {
      soundSynth.setMuted(false);
    }
    const state = await ambiencePlayer.toggle();
    if (state) {
      soundSynth.playBronzeChime(280);
    }
  };

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {/* Background Ambience Audio Toggle with 44px minimum touch target */}
      <button
        id="btn-ambience-toggle"
        onClick={toggleAmbience}
        className={`min-h-[44px] px-3 py-2 rounded-full border text-xs tracking-wider transition-all duration-300 flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-amber-400 ${
          isAmbienceOn
            ? "border-amber-400/70 bg-amber-950/40 text-amber-200 shadow-[0_0_12px_rgba(212,175,55,0.3)]"
            : "border-stone-800 bg-stone-900/60 text-stone-400 hover:text-stone-200 hover:border-stone-700"
        }`}
        title={isAmbienceOn ? "Turn off background museum ambience" : "Turn on background museum ambience"}
        aria-label={isAmbienceOn ? "Ambience audio is ON. Click to turn off." : "Ambience audio is OFF. Click to turn on."}
      >
        {isAmbienceOn ? (
          <span className="flex items-center gap-[2px] h-3 px-0.5" aria-hidden="true">
            <span className="w-[2px] h-3 bg-amber-400 rounded-full animate-pulse" style={{ animationDuration: "0.8s" }} />
            <span className="w-[2px] h-2 bg-amber-300 rounded-full animate-pulse" style={{ animationDuration: "0.6s", animationDelay: "0.15s" }} />
            <span className="w-[2px] h-2.5 bg-amber-400 rounded-full animate-pulse" style={{ animationDuration: "1.0s", animationDelay: "0.3s" }} />
          </span>
        ) : (
          <Radio className="w-3.5 h-3.5 text-stone-400 shrink-0" />
        )}
        <span className="hidden sm:inline font-mono text-[11px] font-medium">
          {isAmbienceOn ? "AMBIENCE ON" : "AMBIENCE"}
        </span>
      </button>

      {/* Global Audio Mute / Unmute Button with 44px minimum touch target */}
      <button
        id="btn-audio-mute-toggle"
        onClick={toggleMute}
        className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-stone-800 bg-stone-900/60 text-stone-400 hover:text-amber-300 hover:border-amber-500/40 transition-colors focus:outline-none focus:ring-1 focus:ring-amber-400"
        title={isMuted ? "Unmute all museum audio" : "Mute all museum audio"}
        aria-label={isMuted ? "Unmute all museum audio" : "Mute all museum audio"}
      >
        {isMuted ? <VolumeX className="w-4 h-4 text-stone-500" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
      </button>
    </div>
  );
}
