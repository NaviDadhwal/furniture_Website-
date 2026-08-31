'use client';

import React, { useState, useEffect } from 'react';
import { Eye, MapPin, ArrowUpRight, Clock } from 'lucide-react';
import { SAMPLE_PROJECTS } from '@/lib/constants';
import { fetchProjects } from '@/lib/api';
import { ProjectCaseStudy } from '@/types';

interface GlimpseSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const CATEGORIES = ['All', 'Living Room', 'Modular Kitchen', 'Master Bedroom', 'Full Home', 'Villa'];

export const GlimpseSection: React.FC<GlimpseSectionProps> = ({ onSelectProject }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [projects, setProjects] = useState<ProjectCaseStudy[]>(SAMPLE_PROJECTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchProjects(activeTab);
      setProjects(data);
      setLoading(false);
    }
    load();
  }, [activeTab]);

  const filtered = activeTab === 'All'
    ? projects
    : projects.filter((p) => p.category.toLowerCase().includes(activeTab.toLowerCase()) || activeTab.toLowerCase().includes(p.category.toLowerCase()));

  return (
    <section id="glimpse" className="py-20 sm:py-28 bg-[#FAFAF8] w-full">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-3 border border-neutral-200">
              <Eye className="w-3.5 h-3.5 text-[#7A9E2D]" /> Get a Free Glimpse
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
              Real Homes, <span className="italic font-normal">Sacred Renders</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5A625C] leading-relaxed">
              Explore our real completed projects across Bangalore, Mumbai, Pune & Delhi NCR.
            </p>
          </div>

          {/* Category Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#181B1D] text-white shadow-md border border-black/10'
                    : 'bg-white text-[#23272A] border border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj._id}
              onClick={() => onSelectProject(proj)}
              className="group bg-white rounded-3xl overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 border border-neutral-200 flex flex-col cursor-pointer hover:border-neutral-300"
            >
              {/* Image Preview */}
              <div className="relative h-64 w-full bg-neutral-100 overflow-hidden">
                <img
                  src={proj.thumbnail || proj.images[0]}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-[#181B1D] shadow-xs border border-black/5">
                    {proj.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider">
                    {proj.style}
                  </span>
                </div>

                {/* Hover overlay icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-[#181B1D] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs text-white/80 font-semibold flex items-center gap-1 mb-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C8DC89]" /> {proj.city} • {proj.bhk}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-xl text-white">
                    {proj.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-[#5A625C] line-clamp-2 leading-relaxed mb-4">
                  {proj.description}
                </p>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#181B1D]">{proj.costRange}</span>
                  <span className="text-[#6E7A71] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#7A9E2D]" /> {proj.handoverDays} Days Handover
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
