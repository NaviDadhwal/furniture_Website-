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
    <section id="glimpse" className="py-20 sm:py-28 bg-[#FEFAF6] w-full">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAD8C0] text-[#A79277] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D1BB9E]/40">
              <Eye className="w-3.5 h-3.5 text-[#A79277]" /> Get a Free Glimpse
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C221E] tracking-tight">
              Real Homes, <span className="italic font-normal text-[#A79277]">Sacred Renders</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#57483E] leading-relaxed">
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
                    ? 'bg-[#A79277] text-[#FFF2E1] shadow-md border border-[#FFF2E1]/20'
                    : 'bg-[#FFF2E1] text-[#2C221E] border border-[#D1BB9E] hover:bg-[#EAD8C0]'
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
              className="group bg-[#FFF2E1] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#D1BB9E]/60 flex flex-col cursor-pointer hover:border-[#A79277]"
            >
              {/* Image Preview */}
              <div className="relative h-64 w-full bg-[#EAD8C0] overflow-hidden">
                <img
                  src={proj.thumbnail || proj.images[0]}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-transparent to-[#2C221E]/20" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FFF2E1]/95 backdrop-blur-sm text-[11px] font-bold text-[#2C221E] shadow-sm border border-[#D1BB9E]/40">
                    {proj.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#D1BB9E] text-[#2C221E] text-[10px] font-bold uppercase tracking-wider">
                    {proj.style}
                  </span>
                </div>

                {/* Hover overlay icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FFF2E1]/90 backdrop-blur-sm text-[#A79277] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-[#FFF2E1]">
                  <div className="text-xs text-[#D1BB9E] font-semibold flex items-center gap-1 mb-0.5">
                    <MapPin className="w-3.5 h-3.5" /> {proj.city} • {proj.bhk}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-xl text-[#FFF2E1]">
                    {proj.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-[#57483E] line-clamp-2 leading-relaxed mb-4">
                  {proj.description}
                </p>

                <div className="pt-3 border-t border-[#EAD8C0] flex items-center justify-between text-xs">
                  <span className="font-bold text-[#A79277]">{proj.costRange}</span>
                  <span className="text-[#8C7A75] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#A79277]" /> {proj.handoverDays} Days Handover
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
