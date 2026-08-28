'use client';

import React, { useRef, useEffect, useState } from 'react';

const TOTAL_FRAMES = 162;

const getFramePath = (index: number) => {
  const padded = String(index).padStart(3, '0');
  return `/frames/ezgif-frame-${padded}.jpg`;
};

export const ScrollBackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [opacity, setOpacity] = useState(0);

  // Preload all 162 frames into memory
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      const scrollY = window.scrollY || window.pageYOffset;
      const heroThreshold = window.innerHeight * 0.7; // Start fading in right after hero
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollRange = docHeight - heroThreshold;

      if (scrollY < heroThreshold) {
        // Above or inside hero: fade out
        const fadeProgress = Math.max(0, (scrollY - (heroThreshold * 0.4)) / (heroThreshold * 0.6));
        setOpacity(fadeProgress);
      } else {
        setOpacity(1);
      }

      // Calculate progress for frames (from heroThreshold to end of page)
      const progress = scrollRange > 0
        ? Math.max(0, Math.min(1, (scrollY - heroThreshold) / scrollRange))
        : 0;

      const frameIndex = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(progress * (TOTAL_FRAMES - 1)) + 1));
      const img = imagesRef.current[frameIndex - 1];

      if (img && img.complete && img.naturalWidth > 0) {
        ctx.save();
        ctx.scale(dpr, dpr);

        // Aspect cover calculations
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
      }
    };

    const handleScrollOrResize = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    // Initial render
    handleScrollOrResize();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500 overflow-hidden"
      style={{ opacity: opacity * 0.38 }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block"
      />
      {/* Warm Luxury Tint Overlay for maximum content legibility */}
      <div className="absolute inset-0 bg-[#FEFAF6]/50 mix-blend-soft-light" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#FEFAF6]/30 via-transparent to-[#FEFAF6]/40" />
    </div>
  );
};
