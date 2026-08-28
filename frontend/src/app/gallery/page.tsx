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
    <main className="min-h-screen bg-[#FEFAF6] text-[#2C221E]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-16 bg-gradient-to-b from-[#2C221E] via-[#241D19] to-[#2C221E] text-[#FEFAF6] relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#A79277]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#D1BB9E]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A79277]/20 text-[#D1BB9E] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D1BB9E]/30">
            <ImageIcon className="w-3.5 h-3.5 text-[#D1BB9E]" /> Architectural Lookbook
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-[#FEFAF6] tracking-tight max-w-4xl mx-auto leading-tight">
            Inspiration Gallery <br />
            <span className="gold-gradient-text italic font-normal">Real Homes Handed Over in 45 Days</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#EAD8C0] max-w-2xl mx-auto leading-relaxed">
            Browse our gallery of completed luxury residences across Bangalore, Mumbai, Pune, Delhi NCR, and Patiala. Click any project to inspect specifications, materials, and 3D architectural renders.
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[#D1BB9E]">
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#D1BB9E]" /> 4.9/5 Rating Across 2,000+ Homes
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#A79277]" /> 45-Day Punctual Handover
            </span>
          </div>
        </div>
      </section>

      {/* Filter Control Bar */}
      <section className="py-6 bg-[#EAD8C0]/30 border-b border-[#D1BB9E]/50 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {/* Space Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[#2C221E] uppercase tracking-wider flex items-center gap-1 mr-2 flex-shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#A79277]" /> Space:
            </span>
            {SPACE_FILTERS.map((space) => {
              const active = selectedSpace === space;
              return (
                <button
                  key={space}
                  onClick={() => setSelectedSpace(space)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#A79277] text-[#FEFAF6] shadow-md border border-[#FEFAF6]/20'
                      : 'bg-[#FEFAF6] text-[#2C221E] border border-[#D1BB9E] hover:bg-[#EAD8C0]'
                  }`}
                >
                  {space}
                </button>
              );
            })}
          </div>

          {/* Style Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[#57483E] uppercase tracking-wider mr-2 flex-shrink-0">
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
                      ? 'bg-[#2C221E] text-[#FEFAF6]'
                      : 'bg-[#FEFAF6]/60 text-[#57483E] hover:bg-[#EAD8C0]'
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
      <section className="py-16 sm:py-24 bg-[#FEFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="text-xs font-semibold text-[#57483E]">
              Showing <strong className="text-[#2C221E]">{filteredProjects.length}</strong> featured project case studies
            </div>
            <button
              onClick={() => {
                setSelectedSpace('All Spaces');
                setSelectedStyle('All Styles');
              }}
              className="text-xs text-[#A79277] font-semibold hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <div
                key={proj._id}
                onClick={() => setSelectedProject(proj)}
                className="group bg-[#FEFAF6] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-[#D1BB9E]/60 flex flex-col cursor-pointer hover:border-[#A79277]"
              >
                {/* Image Preview Container */}
                <div className="relative h-64 sm:h-72 w-full bg-[#EAD8C0] overflow-hidden">
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#FEFAF6]/95 backdrop-blur-sm text-[11px] font-bold text-[#2C221E] shadow-sm border border-[#D1BB9E]/40">
                      {proj.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#A79277] text-[#FEFAF6] text-[10px] font-bold uppercase tracking-wider">
                      {proj.style}
                    </span>
                  </div>

                  {/* Hover Inspect Icon */}
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FEFAF6]/90 backdrop-blur-sm text-[#A79277] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  {/* Bottom Text Overlay */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-[#FEFAF6]">
                    <div className="text-xs text-[#D1BB9E] font-semibold flex items-center gap-1 mb-0.5">
                      <MapPin className="w-3.5 h-3.5" /> {proj.city} • {proj.bhk}
                    </div>
                    <h3 className="font-serif-luxury font-bold text-xl text-[#FEFAF6]">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                {/* Card Specs */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-[#57483E] line-clamp-2 leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  <div className="pt-4 border-t border-[#EAD8C0] flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#8C7A75] block text-[10px] uppercase">Budget Range</span>
                      <strong className="text-[#2C221E]">{proj.costRange}</strong>
                    </div>
                    <div>
                      <span className="text-[#8C7A75] block text-[10px] uppercase">Handover</span>
                      <strong className="text-[#2C221E]">{proj.handoverDays} Days</strong>
                    </div>
                    <span className="text-[#A79277] font-semibold group-hover:underline flex items-center gap-0.5">
                      Inspect Specs →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Customizer Banner */}
          <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-[#2C221E] text-[#FEFAF6] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-[#A79277]/30">
            <div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#FEFAF6]">
                Love an aesthetic you see in our gallery?
              </h3>
              <p className="text-xs sm:text-sm text-[#EAD8C0] mt-1 max-w-xl">
                Our design architects can adapt any portfolio concept to your floor plan dimensions with custom finishes and millimeter precision.
              </p>
            </div>
            <button
              onClick={() => setConsultationOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#A79277] text-[#FEFAF6] hover:bg-[#8F795E] font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer flex-shrink-0 border border-[#FEFAF6]/20"
            >
              <Sparkles className="w-4 h-4 text-[#FEFAF6]" />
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
