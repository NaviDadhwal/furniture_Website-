'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';

const TOTAL_FRAMES = 162;

const getFramePath = (index: number) => {
  const padded = String(index).padStart(3, '0');
  return `/frames/ezgif-frame-${padded}.jpg`;
};

export const ScrollBackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(1);
  const rafRef = useRef<number | null>(null);
  const [activeFrameDisplay, setActiveFrameDisplay] = useState(1);
  const [showIndicator, setShowIndicator] = useState(false);

  // Preload all 162 frames immediately
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images.push(img);
    }
    imagesRef.current = images;

    // Render frame 1 immediately when ready
    if (images[0]) {
      images[0].onload = () => renderFrame(1);
      if (images[0].complete) renderFrame(1);
    }
  }, []);

  const renderFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIdx - 1];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Full screen edge-to-edge stretch & fit so it covers 100% of screen without empty margins
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    ctx.restore();
  }, []);

  // Listen to window scroll and sync frame
  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;

        const scrollY = window.scrollY || window.pageYOffset;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        if (maxScroll <= 0) return;

        // Progress from 0 (top) to 1 (bottom of entire page)
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

        const targetFrame = Math.max(
          1,
          Math.min(TOTAL_FRAMES, Math.round(progress * (TOTAL_FRAMES - 1)) + 1)
        );

        setShowIndicator(scrollY > 100);

        if (targetFrame !== currentFrameRef.current) {
          currentFrameRef.current = targetFrame;
          setActiveFrameDisplay(targetFrame);
          renderFrame(targetFrame);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Initial render
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [renderFrame]);

  return (
    <div className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden">
      {/* Edge-to-edge Full Screen Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'fill',
          opacity: 0.95,
        }}
      />

      {/* Subtle luxury ambient vignette only at edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 pointer-events-none" />

      {/* Live Scroll Progress Pill at Bottom Left */}
      {showIndicator && (
        <div className="absolute bottom-6 left-6 z-30 px-4 py-2 rounded-full bg-[#2C221E]/90 backdrop-blur-md text-[#FEFAF6] text-xs font-bold flex items-center gap-2 shadow-2xl border border-[#D1BB9E]/50 pointer-events-none transition-opacity duration-300">
          <span className="w-2.5 h-2.5 rounded-full bg-[#A79277] animate-pulse" />
          <span>Interactive Transformation • Frame {activeFrameDisplay}/{TOTAL_FRAMES}</span>
        </div>
      )}
    </div>
  );
};
