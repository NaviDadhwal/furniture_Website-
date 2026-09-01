'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Calculator,
  ArrowRight,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ChevronDown,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConsultation }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Direct DOM property enforcement for cross-browser autoplay
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('muted', '');

    const playVideo = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    // Attempt immediately and on loadedmetadata
    playVideo();
    video.addEventListener('loadeddata', playVideo);
    video.addEventListener('canplay', playVideo);

    // Fallback on first user interaction if browser policy strictly requires gesture
    const handleFirstInteraction = () => {
      if (video && video.paused) {
        video.muted = true;
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };

    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('click', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('scroll', handleFirstInteraction, { once: true, passive: true });

    return () => {
      video.removeEventListener('loadeddata', playVideo);
      video.removeEventListener('canplay', playVideo);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const scrollToBrandIntro = () => {
    const el = document.getElementById('brand-intro');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#141210]">
      {/* Background Video with Instant Streaming & Autoplay */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
          className="w-full h-full object-cover scale-100 transition-transform duration-1000"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          <img
            src="/hero-bg.png"
            alt="Spiritual Home Solutions Sanctuary Background"
            className="w-full h-full object-cover"
          />
        </video>
      </div>

      {/* Cinematic Ultra-Clean Ambient Overlays for Crystal Contrast */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 pointer-events-none" />

      {/* Top Spacer for Floating Navbar */}
      <div className="w-full pt-28 sm:pt-32" />

      {/* Minimalist Hero Content - Very Little Text for Maximum Visual Impact */}
      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10 flex flex-col items-center my-auto py-6">
        {/* Subtle Brand Tag Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white/95 text-xs font-semibold tracking-widest uppercase mb-4 shadow-xl">
          <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" />
          <span>Spiritual Home Solutions</span>
        </div>

        {/* Crisp, Focused Headline */}
        <h1 className="font-serif-luxury font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.12] tracking-tight max-w-4xl mx-auto text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
          Crafting <span className="italic font-normal text-white/95">Sacred Sanctuaries</span> & Timeless Homes
        </h1>

        {/* Minimal Short Subline */}
        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-white/90 max-w-xl mx-auto font-light leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          Harmonious architecture, precision modular engineering, and bespoke luxury interiors.
        </p>

        {/* Minimal Action CTAs */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md mx-auto">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-semibold text-sm transition-all shadow-xl hover:shadow-2xl active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Book Free Consultation</span>
          </button>

          <Link
            href="/cost-estimator"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md font-semibold text-sm transition-all border border-white/30 hover:border-white/60 active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <Calculator className="w-4 h-4 text-white" />
            <span>Calculate Cost</span>
            <ArrowRight className="w-4 h-4 text-white/80" />
          </Link>
        </div>
      </div>

      {/* Bottom Scroll Prompt & Media Controls */}
      <div className="relative z-10 w-full px-6 sm:px-10 pb-6 flex items-center justify-between">
        <div className="hidden sm:block w-24" />

        {/* Central Scroll Down Prompt */}
        <button
          onClick={scrollToBrandIntro}
          className="mx-auto flex flex-col items-center gap-1.5 text-white/80 hover:text-white transition-colors cursor-pointer group"
          aria-label="Scroll to discover brand story"
        >
          <span className="text-[11px] font-medium tracking-widest uppercase text-white/70 group-hover:text-white transition-colors">
            Discover Our Story
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce text-white/90" />
        </button>

        {/* Media Controls (Bottom Right: Play/Pause & Mute/Unmute) */}
        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            className="p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white/80 hover:text-white backdrop-blur-md border border-white/15 transition-all text-xs flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-white" />}
          </button>

          <button
            onClick={toggleAudio}
            aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
            className="p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white/80 hover:text-white backdrop-blur-md border border-white/15 transition-all text-xs flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-white" />}
          </button>
        </div>
      </div>
    </section>
  );
};
