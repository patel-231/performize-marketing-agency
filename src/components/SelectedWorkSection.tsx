import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Globe, Layers, Lock } from 'lucide-react';
import { AGENCY_PROJECTS } from '../data/agencyData';
import { Project } from '../types';

interface SelectedWorkSectionProps {
  onSelectProject: (project: Project) => void;
  onOpenResults: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onSelectProject,
  onOpenResults
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'd2c' | 'ecommerce' | 'lead-generation'>('all');

  const categories: { id: 'all' | 'd2c' | 'ecommerce' | 'lead-generation'; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'd2c', label: 'D2C' },
    { id: 'ecommerce', label: 'Ecommerce' },
    { id: 'lead-generation', label: 'Lead Generation' }
  ];

  const filteredProjects = AGENCY_PROJECTS.filter((proj) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'd2c') return proj.category.toLowerCase().includes('d2c');
    if (activeFilter === 'ecommerce') return proj.category.toLowerCase().includes('ecommerce');
    if (activeFilter === 'lead-generation') return proj.category.toLowerCase().includes('lead generation');
    return true;
  });

  const formatDisplayUrl = (url?: string) => {
    if (!url) return 'performize.agency';
    try {
      const parsed = new URL(url);
      return `${parsed.hostname}${parsed.pathname !== '/' ? parsed.pathname.slice(0, 26) : ''}`;
    } catch {
      return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
  };

  return (
    <section id="selected-portfolio" className="py-24 sm:py-32 bg-[#FAFAFC] border-b border-[#E2E8F0] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header with Title and Filter Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-[#E2E8F0] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#E60023] font-bold mb-3">
              <Layers className="w-4 h-4 text-[#E60023]" />
              <span>Selected Portfolio</span>
              <span className="text-[#64748B]">/ 02 · Client Showcase</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] uppercase tracking-tight">
              Brands Scaling With Performize
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E2E8F0] rounded-xl self-start md:self-auto overflow-x-auto max-w-full shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  activeFilter === cat.id
                    ? 'bg-[#E60023] text-white shadow-[0_4px_14px_rgba(230,0,35,0.28)]'
                    : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F6FA]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stack of Cards Container */}
        <div className="relative pb-24 space-y-12 sm:space-y-16">
          {filteredProjects.map((project, idx) => {
            const stickyTop = 110 + idx * 24;
            const zIndex = 10 + idx;

            return (
              <div
                key={project.id}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: zIndex
                }}
                onClick={() => onSelectProject(project)}
                data-cursor="project"
                className="sticky rounded-3xl bg-white border border-[#E2E8F0] transition-all duration-500 hover:border-[#E60023]/60 group cursor-pointer shadow-[0_-10px_30px_rgba(15,23,42,0.05),0_20px_50px_rgba(15,23,42,0.09)] overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                  {/* Left Column: Professional Website Screenshot Browser Frame (7 cols) */}
                  <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 bg-[#F4F6FA] flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
                    <div className="rounded-2xl overflow-hidden border border-[#CBD5E1] bg-white shadow-lg group-hover:border-[#94A3B8] transition-colors">
                      {/* Minimal Light Browser Window Header */}
                      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        </div>

                        <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-md bg-white border border-[#E2E8F0] flex items-center justify-center gap-1.5 text-[11px] font-mono-numbers text-[#475569] truncate">
                          <Lock className="w-3 h-3 text-[#16A34A] shrink-0" />
                          <span className="truncate">{formatDisplayUrl(project.websiteUrl)}</span>
                        </div>

                        <span className="px-2.5 py-0.5 rounded bg-[#FFF1F2] border border-[#FECDD3] text-[10px] font-mono-numbers text-[#E60023] font-bold shrink-0">
                          {project.category}
                        </span>
                      </div>

                      {/* Crisp Full Website Screenshot */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                        <img
                          src={project.image}
                          alt={`${project.title} official website showcase`}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Client Details & Quantified Metrics (5 cols) */}
                  <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono-numbers text-[#64748B] mb-3">
                        <span className="text-[#059669] font-bold uppercase tracking-wider truncate pr-2">
                          {project.clientIndustry}
                        </span>
                        <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#F4F6FA] border border-[#E2E8F0] text-[#475569] font-semibold shrink-0">
                          Client #0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-[#0F172A] group-hover:text-[#E60023] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-[#475569] text-sm sm:text-base leading-relaxed mt-4">
                        {project.shortDescription}
                      </p>

                      {/* Quantified Metrics Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-[#E2E8F0]">
                        {project.results.map((res) => (
                          <div key={res.label} className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="font-display font-bold text-lg sm:text-xl text-[#0F172A] font-mono-numbers">
                              {res.value}
                            </div>
                            <div className="text-[10px] text-[#64748B] uppercase tracking-wider mt-1 line-clamp-1 font-medium">
                              {res.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA trigger + Website quick link */}
                    <div className="pt-8 mt-6 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono-numbers uppercase text-[#64748B] group-hover:text-[#0F172A] font-semibold transition-colors">
                          Inspect Audit
                        </span>
                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[11px] font-mono-numbers text-[#1D4ED8] font-semibold transition-colors"
                          >
                            <Globe className="w-3 h-3" />
                            <span>Website</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <div className="w-11 h-11 rounded-full bg-[#F4F6FA] group-hover:bg-[#E60023] text-[#0F172A] group-hover:text-white border border-[#E2E8F0] group-hover:border-transparent flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-105 shrink-0">
                        <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Results Button */}
        <div className="text-center pt-8">
          <button
            onClick={onOpenResults}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white hover:bg-[#0F172A] border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] hover:text-white font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-md active:scale-95 group"
          >
            <span>View All Results</span>
            <ArrowUpRight className="w-4 h-4 text-[#E60023] group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
};
