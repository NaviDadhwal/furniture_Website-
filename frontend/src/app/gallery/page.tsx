'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { ProjectDetailModal } from '@/components/modals/ProjectDetailModal';
import { Sparkles, MapPin, ArrowUpRight, Star, Clock, Eye, SlidersHorizontal, Image as ImageIcon } from 'lucide-react';
import { SAMPLE_PROJECTS } from '@/lib/constants';
import { fetchProjects } from '@/lib/api';
import { ProjectCaseStudy } from '@/types';

const SPACE_FILTERS = ['All Spaces', '3 BHK', '4 BHK', '2 BHK', 'Modular Kitchen', 'Living Room', 'Villa'];
const STYLE_FILTERS = ['All Styles', 'Modern Contemporary', 'Scandinavian', 'Italian Modern', 'Neo-Classical', 'Minimalist'];

export default function GalleryPage() {
  const [selectedSpace, setSelectedSpace] = useState('All Spaces');
  const [selectedStyle, setSelectedStyle] = useState('All Styles');
  const [projects, setProjects] = useState<ProjectCaseStudy[]>(SAMPLE_PROJECTS);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  React.useEffect(() => {
    async function load() {
      const data = await fetchProjects();
      if (data && data.length > 0) {
        setProjects(data);
      }
    }
    load();
  }, []);

  const filteredProjects = projects.filter((p) => {
    const matchSpace =
      selectedSpace === 'All Spaces' ||
      p.bhk.toLowerCase().includes(selectedSpace.toLowerCase()) ||
      p.category.toLowerCase().includes(selectedSpace.toLowerCase());

    const matchStyle =
      selectedStyle === 'All Styles' ||
      p.style.toLowerCase().includes(selectedStyle.toLowerCase());

    return matchSpace && matchStyle;
  });

  return (
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-16 bg-gradient-to-b from-[#181B1D] via-[#23272A] to-[#181B1D] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#7A9E2D]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#C8DC89]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-4 border border-white/10">
            <ImageIcon className="w-3.5 h-3.5 text-[#7A9E2D]" /> Architectural Lookbook
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-4xl mx-auto leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            Inspiration Gallery <br />
            <span className="text-[#C8DC89] italic font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">Real Homes Handed Over in 45 Days</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light">
            Browse our gallery of completed luxury residences across Bangalore, Mumbai, Pune, Delhi NCR, and Patiala. Click any project to inspect specifications, materials, and 3D architectural renders.
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-neutral-300">
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#7A9E2D] text-[#7A9E2D]" /> 4.9/5 Rating Across 2,000+ Homes
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#7A9E2D]" /> 45-Day Punctual Handover
            </span>
          </div>
        </div>
      </section>

      {/* Filter Control Bar */}
      <section className="py-6 bg-[#FAFAF8] border-b border-neutral-200 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {/* Space Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[#181B1D] uppercase tracking-wider flex items-center gap-1 mr-2 flex-shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A9E2D]" /> Space:
            </span>
            {SPACE_FILTERS.map((space) => {
              const active = selectedSpace === space;
              return (
                <button
                  key={space}
                  onClick={() => setSelectedSpace(space)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#181B1D] text-white shadow-md'
                      : 'bg-white text-[#181B1D] border border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {space}
                </button>
              );
            })}
          </div>

          {/* Style Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[#5A625C] uppercase tracking-wider mr-2 flex-shrink-0">
              Style:
            </span>
            {STYLE_FILTERS.map((style) => {
              const active = selectedStyle === style;
              return (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#181B1D] text-white'
                      : 'bg-white text-[#5A625C] border border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 sm:py-24 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="text-xs font-semibold text-[#5A625C]">
              Showing <strong className="text-[#181B1D]">{filteredProjects.length}</strong> featured project case studies
            </div>
            <button
              onClick={() => {
                setSelectedSpace('All Spaces');
                setSelectedStyle('All Styles');
              }}
              className="text-xs text-[#7A9E2D] font-semibold hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <div
                key={proj._id}
                onClick={() => setSelectedProject(proj)}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-neutral-200 flex flex-col cursor-pointer hover:border-neutral-400"
              >
                {/* Image Preview Container */}
                <div className="relative h-64 sm:h-72 w-full bg-neutral-100 overflow-hidden">
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181B1D]/80 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-[#181B1D] shadow-sm border border-neutral-200">
                      {proj.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#7A9E2D] text-white text-[10px] font-bold uppercase tracking-wider">
                      {proj.style}
                    </span>
                  </div>

                  {/* Hover Inspect Icon */}
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-[#181B1D] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  {/* Bottom Text Overlay */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                    <div className="text-xs text-[#C8DC89] font-semibold flex items-center gap-1 mb-0.5">
                      <MapPin className="w-3.5 h-3.5" /> {proj.city} • {proj.bhk}
                    </div>
                    <h3 className="font-serif-luxury font-bold text-xl text-white">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                {/* Card Specs */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-[#5A625C] line-clamp-2 leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#5A625C] block text-[10px] uppercase">Budget Range</span>
                      <strong className="text-[#181B1D]">{proj.costRange}</strong>
                    </div>
                    <div>
                      <span className="text-[#5A625C] block text-[10px] uppercase">Handover</span>
                      <strong className="text-[#181B1D]">{proj.handoverDays} Days</strong>
                    </div>
                    <span className="text-[#7A9E2D] font-semibold group-hover:underline flex items-center gap-0.5">
                      Inspect Specs →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Customizer Banner */}
          <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-[#181B1D] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/10">
            <div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                Love an aesthetic you see in our gallery?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-xl">
                Our design architects can adapt any portfolio concept to your floor plan dimensions with custom finishes and millimeter precision.
              </p>
            </div>
            <button
              onClick={() => setConsultationOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#7A9E2D] text-white hover:bg-[#688723] font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer flex-shrink-0 border border-white/20"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Get Similar Design For My Home</span>
            </button>
          </div>
        </div>
      </section>

      <Footer
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <FloatingCTA
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => {
          setSelectedProject(null);
          setConsultationOpen(true);
        }}
      />
    </main>
  );
}
