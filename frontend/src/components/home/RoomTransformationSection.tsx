'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Sparkles, Play, Pause, RotateCcw, Sliders, CheckCircle2, ArrowRight } from 'lucide-react';

interface RoomTransformationSectionProps {
  onOpenConsultation: () => void;
}

const TOTAL_FRAMES = 162;

// Helper to format frame path: /frames/ezgif-frame-001.jpg
const getFramePath = (index: number) => {
  const padded = String(index).padStart(3, '0');
  return `/frames/ezgif-frame-${padded}.jpg`;
};

const MILESTONES = [
  {
    range: [1, 40],
    phase: 'Phase 01',
    title: 'Raw Space & Precision Laser Survey',
    desc: 'Every wall, beam clearance, and electrical point is laser-mapped with 0.5mm accuracy.',
  },
  {
    range: [41, 90],
    phase: 'Phase 02',
    title: 'Modular Layout & Architectural Fitment',
    desc: 'Factory-engineered woodwork and structural cabinetry modules arrive on site for clean assembly.',
  },
  {
    range: [91, 135],
    phase: 'Phase 03',
    title: 'Artisan Wood Paneling & Custom Furniture',
    desc: 'Natural oak veneers, fluted accent walls, and custom upholstered seating take shape.',
  },
  {
    range: [136, 162],
    phase: 'Phase 04',
    title: 'Turnkey Handover & 5-Year Warranty',
    desc: 'Professional 146-point audit, deep cleaning, and presentation of the golden keys in 45 days.',
  },
];

export const RoomTransformationSection: React.FC<RoomTransformationSectionProps> = ({ onOpenConsultation }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const [currentFrame, setCurrentFrame] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload all 162 frames into memory
  useEffect(() => {
    let count = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        count++;
        setLoadedCount(count);
        if (count >= 30) {
          setIsLoaded(true);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // Draw current frame to canvas with aspect-ratio cover
  const renderFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIdx - 1];
    if (!img || !img.complete) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Cover fit
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let renderW = width;
    let renderH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      renderH = width / imgRatio;
      offsetY = (height - renderH) / 2;
    } else {
      renderW = height * imgRatio;
      offsetX = (width - renderW) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();
  }, []);

  // Re-draw when currentFrame changes
  useEffect(() => {
    renderFrame(currentFrame);
  }, [currentFrame, renderFrame]);

  // Handle Scroll-driven animation when section is in viewport
  useEffect(() => {
    const handleScroll = () => {
      if (isPlaying) return;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowH = window.innerHeight;

      // Calculate progress while container is scrolling through viewport
      const totalScrollDistance = rect.height - windowH;
      if (totalScrollDistance <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollDistance));

      const frameIndex = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(progress * (TOTAL_FRAMES - 1)) + 1));
      setCurrentFrame(frameIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isPlaying]);

  // Handle Autoplay Loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        if (prev >= TOTAL_FRAMES) return 1;
        return prev + 1;
      });
    }, 45); // ~22 fps smooth speed

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Determine active milestone
  const activeMilestone = MILESTONES.find(
    (m) => currentFrame >= m.range[0] && currentFrame <= m.range[1]
  ) || MILESTONES[0];

  const progressPercent = Math.round(((currentFrame - 1) / (TOTAL_FRAMES - 1)) * 100);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[160vh] bg-[#141718] text-white py-12"
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-between min-h-[82vh]">
        {/* Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-bold uppercase tracking-wider mb-2 border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" /> Interactive Living Space Transformation
            </div>
            <h2 className="font-serif-luxury font-bold text-2xl sm:text-4xl text-white tracking-tight">
              Scroll To Watch Your <span className="italic font-normal text-white/90">Dream Home Evolve</span>
            </h2>
          </div>

          {/* Interactive Player Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 rounded-full bg-white text-[#141718] hover:bg-neutral-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause Auto-Play' : 'Play Transformation'}</span>
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setCurrentFrame(1);
              }}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/10"
              title="Reset to frame 1"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <span className="text-xs font-semibold text-white/80 bg-white/10 px-3 py-1.5 rounded-full border border-white/15">
              Frame {currentFrame}/{TOTAL_FRAMES} ({progressPercent}%)
            </span>
          </div>
        </div>

        {/* Central Canvas & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
          {/* Main Visual Canvas (Left) */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#101213] aspect-square sm:aspect-[16/10] max-h-[520px]">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover block"
            />

            {/* Top Stage Pill */}
            <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-xs font-bold text-white border border-white/15 flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#7A9E2D] animate-pulse" />
              <span>{activeMilestone.phase}: {activeMilestone.title}</span>
            </div>

            {/* Bottom Scrubber Slider inside Canvas Container */}
            <div className="absolute bottom-4 left-4 right-4 z-10 p-3 rounded-2xl bg-black/80 backdrop-blur-md border border-white/15">
              <div className="flex items-center justify-between text-[11px] font-semibold text-white/80 mb-1.5">
                <span>Raw Bare Space</span>
                <span className="text-white font-bold">Drag to Animate ({progressPercent}%)</span>
                <span>Finished Master Living</span>
              </div>
              <input
                type="range"
                min={1}
                max={TOTAL_FRAMES}
                value={currentFrame}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCurrentFrame(Number(e.target.value));
                }}
                className="w-full accent-[#7A9E2D] cursor-pointer h-1.5 bg-white/20 rounded-lg"
              />
            </div>
          </div>

          {/* Right Phase Cards & CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {MILESTONES.map((m, idx) => {
                const isActive = currentFrame >= m.range[0] && currentFrame <= m.range[1];
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setIsPlaying(false);
                      setCurrentFrame(m.range[0]);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/10 border-white/40 shadow-xl scale-102 ring-1 ring-white/30'
                        : 'bg-white/5 border-white/10 hover:border-white/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`text-[11px] font-bold uppercase tracking-wider ${isActive ? 'text-[#C8DC89]' : 'text-white/60'}`}>
                        {m.phase}
                      </span>
                      {isActive && <CheckCircle2 className="w-4 h-4 text-[#C8DC89]" />}
                    </div>
                    <h3 className="font-serif-luxury font-bold text-sm sm:text-base text-white mb-1">
                      {m.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Conversion Action */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-white">Love this transformation?</div>
                <div className="text-[11px] text-white/70">Get 3D design simulation for your floor plan.</div>
              </div>
              <button
                onClick={onOpenConsultation}
                className="px-4 py-2.5 rounded-full bg-white text-[#141718] hover:bg-neutral-200 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer flex-shrink-0 shadow-md"
              >
                <span>Book 3D Design</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
