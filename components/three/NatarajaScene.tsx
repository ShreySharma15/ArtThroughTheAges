"use client";

import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import NatarajaModel from "./NatarajaModel";
import CameraController from "./CameraController";
import {
  Sparkles,
  RotateCcw,
  Info,
  X,
  ShieldCheck,
  Landmark,
  ZoomIn,
  ZoomOut,
  Layers,
  Calendar,
  ExternalLink,
  Eye,
} from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

interface HotspotConfig {
  id: string;
  name: string;
  sanskrit: string;
  position3D: [number, number, number];
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  photoPos: { x: number; y: number }; // Percentage on 2D photo
  description: string;
  significance: string;
}

const natarajaHotspots: HotspotConfig[] = [
  {
    id: "prabhamandala",
    name: "Ring of Cosmic Fire",
    sanskrit: "प्रभामण्डल (Tiruvasi)",
    position3D: [0, 2.5, 0],
    cameraPos: [0, 1.8, 3.2],
    lookAt: [0, 1.5, 0],
    photoPos: { x: 50, y: 14 },
    description:
      "The circular aureole bordered with 32 tongues of leaping fire symbolizes the endless cosmic cycle of time, creation, and dissolution.",
    significance:
      "Represents the macrocosmic boundary of the universe within which the dance of life and death eternally turns.",
  },
  {
    id: "damaru",
    name: "Hourglass Drum",
    sanskrit: "डमरू (Nada-Brahman)",
    position3D: [1.3, 1.2, 0],
    cameraPos: [1.0, 0.8, 2.4],
    lookAt: [0.8, 0.8, 0],
    photoPos: { x: 74, y: 34 },
    description:
      "Held in Shiva's upper right hand. The drum beats the rhythm of time, sound (Nada), and the primordial genesis of creation (Srishti).",
    significance: "The universe originates from the primal vibration of sound.",
  },
  {
    id: "agni",
    name: "Flame of Dissolution",
    sanskrit: "अग्नि (Pralaya / Samhara)",
    position3D: [-1.3, 1.3, 0],
    cameraPos: [-1.0, 0.8, 2.4],
    lookAt: [-0.8, 0.8, 0],
    photoPos: { x: 26, y: 34 },
    description:
      "Cradled in the upper left hand. The flame represents transformation and destruction—destroying delusion and outdated forms.",
    significance: "Destruction is not evil, but the indispensable prelude to rebirth.",
  },
  {
    id: "abhaya-foot",
    name: "Abhaya Mudra & Raised Foot",
    sanskrit: "अभय मुद्रा व कुञ्चितपाद (Moksha)",
    position3D: [-0.6, -0.4, 0.5],
    cameraPos: [-0.3, -0.3, 2.2],
    lookAt: [-0.3, -0.4, 0],
    photoPos: { x: 44, y: 56 },
    description:
      "The lower right hand grants fearlessness; the lower left arm directs the seeker downward to the raised left foot (Kunjita Pada).",
    significance:
      "The supreme refuge where mortals attain salvation (Moksha) from the cycle of rebirth.",
  },
  {
    id: "apasmara",
    name: "Apasmara Purusha",
    sanskrit: "अपस्मार पुरुष (Dwarf of Ignorance)",
    position3D: [0.3, -1.5, 0],
    cameraPos: [0.2, -1.0, 2.4],
    lookAt: [0.2, -1.4, 0],
    photoPos: { x: 50, y: 84 },
    description:
      "The dwarf demon of spiritual forgetfulness and ego pinned firmly beneath Shiva's right foot.",
    significance:
      "Shiva does not kill the dwarf, but immobilizes him—symbolizing that ignorance cannot be erased forever, but must be continuously subdued.",
  },
];

function CanvasLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-4 bg-black/90 border border-amber-500/40 rounded-lg text-center min-w-[240px]">
        <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin mb-3" />
        <span className="font-mono text-xs text-amber-300 tracking-wider">PREPARING 3D MESH</span>
        <span className="text-[11px] text-stone-400 font-editorial mt-1">
          Loading procedural reconstruction…
        </span>
      </div>
    </Html>
  );
}

const emptySubscribe = () => () => {};

export default function NatarajaScene() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeTab, setActiveTab] = useState<"authentic" | "reconstruction">("authentic");
  const [activeHotspot, setActiveHotspot] = useState<HotspotConfig | null>(null);
  const [cameraTargetPos, setCameraTargetPos] = useState<[number, number, number] | null>(null);
  const [cameraTargetLookAt, setCameraTargetLookAt] = useState<[number, number, number] | null>(null);
  const [photoZoom, setPhotoZoom] = useState<number>(1);

  const handleSelectHotspot = (spot: HotspotConfig) => {
    soundSynth.playClick();
    if (activeHotspot?.id === spot.id) {
      setActiveHotspot(null);
      setCameraTargetPos(null);
      setCameraTargetLookAt(null);
    } else {
      setActiveHotspot(spot);
      setCameraTargetPos(spot.cameraPos);
      setCameraTargetLookAt(spot.lookAt);
      soundSynth.playBronzeChime(360);
    }
  };

  const handleResetCamera = () => {
    soundSynth.playClick();
    setActiveHotspot(null);
    setCameraTargetPos(null);
    setCameraTargetLookAt(null);
  };

  const handleZoomIn = () => {
    soundSynth.playClick();
    setPhotoZoom((prev) => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    soundSynth.playClick();
    setPhotoZoom((prev) => Math.max(prev - 0.25, 0.8));
  };

  const handleResetZoom = () => {
    soundSynth.playClick();
    setPhotoZoom(1);
  };

  if (!mounted) {
    return (
      <div className="h-[650px] w-full flex items-center justify-center bg-[#0a0a0d] border border-stone-800 rounded-xl">
        <div className="text-center font-mono text-xs text-amber-400">Initializing Exhibition…</div>
      </div>
    );
  }

  return (
    <section id="hero-3d" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-6 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Curatorial Centerpiece • Dual Exhibition</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-amber-100 tracking-wider gold-glow">
          Chola Bronze Nataraja
        </h2>
        <p className="font-editorial text-base sm:text-xl text-stone-300 leading-relaxed">
          Lord of the Cosmic Dance • c. 11th Century CE • Thanjavur, Tamil Nadu. Compare the authentic museum artifact
          with an interactive procedural 3D reconstruction.
        </p>
      </div>

      {/* Dual Mode Switcher Tabs */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex p-1 sm:p-1.5 rounded-xl bg-[#111116] border border-stone-800 shadow-xl max-w-full">
          <button
            onClick={() => {
              soundSynth.playClick();
              setActiveTab("authentic");
              setActiveHotspot(null);
            }}
            className={`min-h-[44px] px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 focus:outline-none focus:ring-1 focus:ring-amber-400 ${
              activeTab === "authentic"
                ? "bg-amber-400 text-black font-bold shadow-[0_0_20px_rgba(212,175,55,0.6)]"
                : "text-stone-400 hover:text-amber-200 hover:bg-stone-900/60"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">AUTHENTIC OBJECT (MUSEUM RECORD)</span>
            <span className="sm:hidden font-bold">REAL ARTIFACT</span>
          </button>

          <button
            onClick={() => {
              soundSynth.playClick();
              setActiveTab("reconstruction");
              setActiveHotspot(null);
            }}
            className={`min-h-[44px] px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 focus:outline-none focus:ring-1 focus:ring-amber-400 ${
              activeTab === "reconstruction"
                ? "bg-amber-400 text-black font-bold shadow-[0_0_20px_rgba(212,175,55,0.6)]"
                : "text-stone-400 hover:text-amber-200 hover:bg-stone-900/60"
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">DIGITAL 3D RECONSTRUCTION</span>
            <span className="sm:hidden font-bold">3D MODEL</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative w-full h-[600px] sm:h-[680px] lg:h-[720px] bg-[#070709] border border-amber-500/30 rounded-2xl overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.9)]">
        {activeTab === "authentic" ? (
          /* ========================================================
             VIEW 1: AUTHENTIC MUSEUM PHOTOGRAPH & PROVENANCE
             ======================================================== */
          <div className="relative w-full h-full flex flex-col lg:flex-row bg-[#09090c]">
            {/* Left/Center: High-Resolution Photo Viewer with Hotspots */}
            <div className="relative flex-1 h-[60%] lg:h-full flex items-center justify-center p-4 sm:p-8 overflow-hidden bg-gradient-to-b from-[#0e0e12] to-[#070709]">
              {/* Authenticity Badge Overlay */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-mono text-[10px] tracking-wider flex items-center gap-1.5 backdrop-blur-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>AUTHENTIC MUSEUM PHOTOGRAPH</span>
                </span>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-black/80 border border-stone-800 text-stone-400 font-mono text-[10px]">
                  Accession 1930.331
                </span>
              </div>

              {/* Zoom Controls */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1 bg-black/80 backdrop-blur-sm border border-stone-800 rounded-full p-1 shadow-lg">
                <button
                  onClick={handleZoomIn}
                  className="p-1.5 rounded-full hover:bg-stone-800 text-stone-300 hover:text-amber-300 transition-colors"
                  title="Zoom In"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-1.5 rounded-full hover:bg-stone-800 text-stone-300 hover:text-amber-300 transition-colors"
                  title="Zoom Out"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="p-1.5 rounded-full hover:bg-stone-800 text-stone-300 hover:text-amber-300 transition-colors"
                  title="Reset Zoom"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Photo Display with Scaled Container */}
              <div
                className="relative w-full h-full max-w-[500px] flex items-center justify-center transition-transform duration-300 ease-out"
                style={{ transform: `scale(${photoZoom})` }}
              >
                <img
                  src={
                    photoZoom > 1.25
                      ? "/images/artifacts/chola-nataraja-large.webp"
                      : "/images/artifacts/chola-nataraja.webp"
                  }
                  alt="Authentic 11th-Century Chola Bronze Nataraja from The Cleveland Museum of Art"
                  className="max-h-full max-w-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)] select-none rounded"
                  draggable={false}
                />

                {/* 2D Hotspot Pins Overlaid on Real Photo with 44px touch targets */}
                {natarajaHotspots.map((spot, i) => {
                  const isActive = activeHotspot?.id === spot.id;
                  return (
                    <div
                      key={spot.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                      style={{ left: `${spot.photoPos.x}%`, top: `${spot.photoPos.y}%` }}
                    >
                      <button
                        onClick={() => handleSelectHotspot(spot)}
                        className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none group"
                        title={spot.name}
                        aria-label={`Inspect ${spot.name}`}
                      >
                        <span
                          className={`relative flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 pointer-events-none ${
                            isActive
                              ? "bg-amber-400 text-black scale-125 border-2 border-white shadow-[0_0_20px_#ffb703]"
                              : "bg-black/85 text-amber-300 border border-amber-400 group-hover:scale-125 shadow-[0_0_10px_rgba(212,175,55,0.7)]"
                          }`}
                        >
                          <span className="text-[11px] font-bold font-mono">{i + 1}</span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Photo Magnification Indicator */}
              {photoZoom !== 1 && (
                <div className="absolute bottom-4 left-4 z-20 px-2.5 py-1 rounded bg-black/85 border border-stone-800 font-mono text-[10px] text-amber-400">
                  {Math.round(photoZoom * 100)}% ZOOM
                  {photoZoom > 1.25 && <span className="text-emerald-400 ml-1.5">• 2400px HIGH-RES</span>}
                </div>
              )}
            </div>

            {/* Right: Museum Institutional Record & Provenance Plaque */}
            <div className="w-full lg:w-[380px] h-[40%] lg:h-full bg-[#0d0d12] border-t lg:border-t-0 lg:border-l border-stone-800 p-5 sm:p-6 overflow-y-auto flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-amber-500 font-semibold uppercase flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5" />
                    <span>INSTITUTIONAL RECORD</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-2 py-0.5 rounded">
                    CC0 PUBLIC DOMAIN
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-amber-100">
                    Nataraja, Shiva as the Lord of Dance
                  </h3>
                  <p className="font-editorial text-xs text-amber-300/80 italic">
                    Chola Dynasty • Tamil Nadu, South India
                  </p>
                </div>

                {/* Museum Details Grid */}
                <div className="space-y-2.5 text-xs font-mono text-stone-300">
                  <div className="flex items-start gap-2">
                    <Landmark className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase block">Preserving Institution</span>
                      <span className="font-semibold text-stone-200">The Cleveland Museum of Art</span>
                      <span className="text-[10px] text-stone-400 block">Gift of Mrs. Ralph King / Hanna Fund</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase block">Date & Dynasty</span>
                      <span className="text-amber-200">c. 10th – 11th Century CE (Chola Period)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase block">Material & Dimensions</span>
                      <span className="text-stone-200">Solid cast copper alloy (Bronze)</span>
                      <span className="text-[10px] text-stone-400 block">111.5 × 101.6 × 29.8 cm • Weight: ~115 kg</span>
                    </div>
                  </div>
                </div>

                {/* Curatorial Citation */}
                <div className="p-3 rounded bg-black/60 border border-stone-800 text-[11px] font-editorial text-stone-300 leading-relaxed">
                  &ldquo;This sculpture is universally acknowledged as one of the finest surviving Chola bronzes in existence.
                  Every flame and contour of the hair was hand-sculpted in beeswax before lost-wax bronze casting.&rdquo;
                </div>
              </div>

              {/* Attribution and Switcher Call to Action */}
              <div className="pt-3 border-t border-stone-800 space-y-2">
                <div className="text-[10px] font-mono text-stone-500 flex items-center justify-between">
                  <span>Photo Source: Cleveland Museum of Art</span>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Clevelandart_1930.331.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>License Record</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>

                <button
                  onClick={() => {
                    soundSynth.playClick();
                    setActiveTab("reconstruction");
                  }}
                  className="w-full py-2 px-3 rounded-lg border border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/50 text-amber-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>LAUNCH DIGITAL 3D RECONSTRUCTION →</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================
             VIEW 2: INTERACTIVE PROCEDURAL 3D RECONSTRUCTION
             ======================================================== */
          <>
            {/* Top Bar: Digital Reconstruction Label & Disclaimer */}
            <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-amber-950/85 border border-amber-500/60 text-amber-300 font-mono text-[10px] tracking-wider flex items-center gap-1.5 backdrop-blur-md shadow-lg">
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>INTERACTIVE DIGITAL RECONSTRUCTION</span>
              </span>
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-black/80 border border-stone-800 text-stone-400 font-mono text-[10px]">
                WebGL Procedural Model (Shilpa Shastras)
              </span>
            </div>

            {/* Viewer Controls Overlay */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                onClick={handleResetCamera}
                className="px-3 py-1.5 rounded-full bg-black/80 border border-stone-800 text-stone-300 hover:text-amber-300 hover:border-amber-500/40 text-xs font-mono flex items-center gap-1.5 backdrop-blur-sm transition-all shadow-lg"
                title="Reset Camera View"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>RESET VIEW</span>
              </button>

              <button
                onClick={() => {
                  soundSynth.playClick();
                  setActiveTab("authentic");
                }}
                className="px-3 py-1.5 rounded-full bg-black/80 border border-stone-800 text-stone-400 hover:text-stone-200 text-xs font-mono flex items-center gap-1.5 backdrop-blur-sm transition-all shadow-lg"
                title="View authentic museum photograph"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>VIEW REAL PHOTO</span>
              </button>
            </div>

            {/* 3D WebGL Canvas */}
            <Canvas
              camera={{ position: [0, 0, 4.8], fov: 45 }}
              className="w-full h-full cursor-grab active:cursor-grabbing"
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            >
              {/* Directional & Studio Lighting */}
              <ambientLight intensity={0.8} />
              <directionalLight position={[5, 6, 4]} intensity={2.5} color="#fff6e0" />
              <directionalLight position={[-5, 4, -3]} intensity={1.2} color="#f5cb42" />
              <pointLight position={[0, -2, 3]} intensity={1.0} color="#ff9e00" />
              <spotLight position={[0, 8, 2]} intensity={3.0} angle={0.6} penumbra={0.8} color="#ffffff" />

              {/* Camera Tween Controller */}
              <CameraController targetPosition={cameraTargetPos} targetLookAt={cameraTargetLookAt} />

              <Suspense fallback={<CanvasLoader />}>
                {/* Nataraja Geometry with Interactive Rotation */}
                <NatarajaModel
                  activeHotspotId={activeHotspot?.id}
                  onHotspotClick={(id) => {
                    const spot = natarajaHotspots.find((s) => s.id === id);
                    if (spot) handleSelectHotspot(spot);
                  }}
                />

                {/* 3D Billboard Hotspot Markers in Scene with 44px touch targets */}
                {natarajaHotspots.map((spot, i) => (
                  <Html key={spot.id} position={spot.position3D} center>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectHotspot(spot);
                      }}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center group focus:outline-none"
                      title={spot.name}
                      aria-label={`Inspect ${spot.name}`}
                    >
                      <span
                        className={`relative flex items-center justify-center w-7 h-7 rounded-full border-2 transition-all duration-300 pointer-events-none ${
                          activeHotspot?.id === spot.id
                            ? "bg-amber-400 border-white text-black scale-125 shadow-[0_0_20px_#ffb703]"
                            : "bg-black/80 border-amber-400 text-amber-300 hover:scale-125 shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                        }`}
                      >
                        <span className="text-[11px] font-bold font-mono">{i + 1}</span>
                        <span className="absolute left-full ml-2 hidden group-hover:block whitespace-nowrap bg-black/95 text-amber-200 text-[10px] font-mono px-2 py-1 rounded border border-amber-500/40">
                          {spot.name}
                        </span>
                      </span>
                    </button>
                  </Html>
                ))}
              </Suspense>

              {/* Orbit Controls with Natural Constraints */}
              <OrbitControls
                enablePan={false}
                minDistance={2.5}
                maxDistance={7.0}
                maxPolarAngle={Math.PI / 2 + 0.15}
                minPolarAngle={Math.PI / 6}
                rotateSpeed={0.8}
                dampingFactor={0.05}
              />
            </Canvas>

            {/* Hotspot Quick-Pills Bar (Bottom Floating) */}
            <div className="absolute bottom-4 left-3 right-3 sm:left-4 sm:right-4 z-20 flex flex-wrap items-center justify-center gap-1.5 pointer-events-none">
              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 bg-black/90 backdrop-blur-md p-1.5 sm:p-2 rounded-xl border border-stone-800 max-w-full shadow-2xl overflow-x-auto">
                {natarajaHotspots.map((spot, i) => {
                  const isActive = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => handleSelectHotspot(spot)}
                      className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all flex items-center gap-1.5 focus:outline-none ${
                        isActive
                          ? "bg-amber-400 text-black font-semibold shadow-[0_0_12px_rgba(212,175,55,0.8)]"
                          : "text-stone-300 hover:text-amber-200 hover:bg-stone-900"
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px]">
                        {i + 1}
                      </span>
                      <span className="hidden sm:inline">{spot.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Selected Hotspot Slide-Out Panel (Shared by both views) */}
        {activeHotspot && (
          <div className="absolute top-16 left-3 right-3 sm:left-auto sm:right-4 z-30 w-auto sm:w-96 bg-[#0d0d12]/95 backdrop-blur-md border border-amber-500/50 rounded-xl p-4 sm:p-5 shadow-[0_10px_40px_rgba(0,0,0,0.9)] max-h-[75%] overflow-y-auto animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase font-semibold block">
                  {activeTab === "authentic" ? "ARTIFACT DETAIL FOCUS" : "3D HOTSPOT FOCUS"}
                </span>
                <h4 className="font-display text-base font-bold text-amber-100 mt-0.5">
                  {activeHotspot.name}
                </h4>
                <span className="text-xs font-serif text-amber-300/90 italic block mt-0.5">
                  {activeHotspot.sanskrit}
                </span>
              </div>
              <button
                onClick={() => {
                  soundSynth.playClick();
                  setActiveHotspot(null);
                  setCameraTargetPos(null);
                  setCameraTargetLookAt(null);
                }}
                className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-stone-400 hover:text-white hover:bg-stone-800 focus:outline-none"
                aria-label="Close hotspot focus"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-stone-300 leading-relaxed font-editorial">
              {activeHotspot.description}
            </p>

            <div className="mt-3 pt-3 border-t border-stone-800 text-xs font-mono text-amber-300/90 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{activeHotspot.significance}</span>
            </div>
          </div>
        )}
      </div>

      {/* Touch / Interaction hint & Academic Clarification Footer */}
      <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-stone-500 px-2">
        <span>
          {activeTab === "authentic"
            ? "Inspect real 11th-century bronze photograph • Use zoom controls or select numbered points"
            : "Click and drag to rotate • Scroll to zoom • Select hotspots to focus camera"}
        </span>
        <span className="text-amber-500/70 text-[11px]">
          {activeTab === "authentic"
            ? "The Cleveland Museum of Art (CC0 1.0 Universal)"
            : "Digital procedural interpretation based on Shilpa Shastras"}
        </span>
      </div>
    </section>
  );
}
