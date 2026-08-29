'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Calculator,
  ShieldCheck,
  ArrowRight,
  Star,
  Volume2,
  VolumeX,
  Play,
  Pause,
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

  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-start items-center pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 overflow-hidden bg-[#1E1815]">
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
          className="w-full h-full object-cover scale-105 transition-transform duration-1000"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          <img
            src="/hero-bg.png"
            alt="Luxury Interior Background"
            className="w-full h-full object-cover"
          />
        </video>
      </div>

      {/* Ultra-Light Ambient Overlay for Maximum Video Brightness & Quality */}
      <div className="absolute inset-0 bg-black/15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1815]/85 via-transparent to-black/25 pointer-events-none" />

      {/* Content Container */}
      <div className="relative w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-3 sm:px-8 lg:px-10 text-center text-white z-10 flex flex-col items-center">
        {/* Floating Top Badge */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#2C221E]/70 backdrop-blur-md border border-[#D1BB9E]/40 text-[#D1BB9E] text-[10px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest mb-2 sm:mb-3.5 lg:mb-4 animate-float shadow-lg">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D1BB9E]" />
          <span>Bespoke Luxury Interiors & Modular Craftsmanship</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif-luxury font-bold text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.14] sm:leading-[1.12] tracking-tight max-w-5xl mx-auto text-[#FEFAF6] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
          Crafting <span className="gold-gradient-text italic font-normal">Sacred Sanctuaries</span> & Timeless Homes
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base lg:text-lg text-[#EAD8C0] max-w-2xl lg:max-w-3xl mx-auto leading-relaxed font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          Where timeless Italian aesthetics meet sacred harmonious architecture. Experience precision modular engineering, 45-day guaranteed handover, and a 10-year warranty.
        </p>

        {/* Dual Primary Action Buttons */}
        <div className="mt-4 sm:mt-6 lg:mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 w-full max-w-md mx-auto">
          <Link
            href="/cost-estimator"
            className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#A79277] text-[#FEFAF6] hover:bg-[#8F795E] font-bold text-xs sm:text-sm transition-all shadow-[0_8px_24px_rgba(167,146,119,0.4)] hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 group cursor-pointer border border-[#FEFAF6]/20"
          >
            <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FEFAF6]" />
            <span>Calculate Interior Cost</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#FEFAF6]/20 hover:bg-[#FEFAF6]/30 text-[#FEFAF6] backdrop-blur-md font-semibold text-xs sm:text-sm transition-all border border-[#FEFAF6]/40 hover:border-[#FEFAF6]/70 active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D1BB9E]" />
            <span>Book Free Consultation</span>
          </button>
        </div>

        {/* Bottom Trust Badges Strip */}
        <div className="mt-5 sm:mt-7 lg:mt-8 pt-3 sm:pt-4 border-t border-[#D1BB9E]/25 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3.5 max-w-5xl mx-auto w-full text-left">
          <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl bg-[#2C221E]/80 backdrop-blur-md border border-[#D1BB9E]/30 shadow-md">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center flex-shrink-0 font-bold text-[10px] sm:text-xs shadow-inner">
              45D
            </div>
            <div>
              <div className="text-[10px] sm:text-xs font-bold text-[#FEFAF6]">45-Day Handover</div>
              <div className="text-[8.5px] sm:text-[10px] text-[#EAD8C0]">Move-in guarantee</div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl bg-[#2C221E]/80 backdrop-blur-md border border-[#D1BB9E]/30 shadow-md">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center flex-shrink-0 shadow-inner">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FEFAF6]" />
            </div>
            <div>
              <div className="text-[10px] sm:text-xs font-bold text-[#FEFAF6]">10-Year Warranty</div>
              <div className="text-[8.5px] sm:text-[10px] text-[#EAD8C0]">100% Protection</div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl bg-[#2C221E]/80 backdrop-blur-md border border-[#D1BB9E]/30 shadow-md">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center flex-shrink-0 shadow-inner">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#D1BB9E] text-[#D1BB9E]" />
            </div>
            <div>
              <div className="text-[10px] sm:text-xs font-bold text-[#FEFAF6]">4.9 / 5 Rating</div>
              <div className="text-[8.5px] sm:text-[10px] text-[#EAD8C0]">2,000+ Families</div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl bg-[#2C221E]/80 backdrop-blur-md border border-[#D1BB9E]/30 shadow-md">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center flex-shrink-0 font-bold text-[10px] sm:text-xs shadow-inner">
              0%
            </div>
            <div>
              <div className="text-[10px] sm:text-xs font-bold text-[#FEFAF6]">Zero Hidden Costs</div>
              <div className="text-[8.5px] sm:text-[10px] text-[#EAD8C0]">Transparent BOQ</div>
            </div>
          </div>
        </div>
      </div>


      {/* Media Controls (Bottom Right: Play/Pause & Mute/Unmute) */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="p-2.5 rounded-full bg-[#2C221E]/75 hover:bg-[#2C221E]/95 text-[#EAD8C0] hover:text-[#FEFAF6] backdrop-blur-md border border-[#D1BB9E]/40 transition-all text-xs flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#D1BB9E]" />}
        </button>

        <button
          onClick={toggleAudio}
          aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
          className="p-2.5 rounded-full bg-[#2C221E]/75 hover:bg-[#2C221E]/95 text-[#EAD8C0] hover:text-[#FEFAF6] backdrop-blur-md border border-[#D1BB9E]/40 transition-all text-xs flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D1BB9E]" />}
        </button>
      </div>
    </section>
  );
};
