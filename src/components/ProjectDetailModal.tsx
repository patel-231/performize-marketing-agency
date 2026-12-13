import React from 'react';
import { Project } from '../types';
import { X, ArrowUpRight, Check, Sparkles, ExternalLink, MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../data/agencyData';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onEnquireForProject: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onEnquireForProject
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-900/60 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-y-auto my-auto text-[#0F172A]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#E60023] text-[#0F172A] hover:text-white border border-[#E2E8F0] flex items-center justify-center transition-colors cursor-pointer shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F4F6FA]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />

          {/* Top metadata */}
          <div className="absolute top-6 left-6 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E2E8F0] text-xs font-mono-numbers text-[#059669] font-semibold shadow-xs">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E2E8F0] text-xs font-mono-numbers text-[#475569] shadow-xs">
              {project.year}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 space-y-8">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-widest text-[#64748B] font-mono-numbers">
                {project.clientIndustry}
              </span>
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#EFF6FF] hover:bg-[#DBEAFE] text-xs font-mono-numbers text-[#1D4ED8] border border-[#BFDBFE] transition-colors font-semibold"
                >
                  <span>{project.websiteUrl.replace('https://', '').replace(/\/$/, '')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-[#0F172A] mt-2">
              {project.title}
            </h2>
            <p className="text-[#475569] text-base sm:text-lg leading-relaxed mt-4">
              {project.fullDescription}
            </p>
          </div>

          {/* Quantified Business Results */}
          <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-xs uppercase tracking-widest text-[#059669] font-mono-numbers font-semibold block mb-4">
              Verified Meta Campaign Performance
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.results.map((res) => (
                <div key={res.label}>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] font-mono-numbers">
                    {res.value}
                  </div>
                  <div className="text-xs font-semibold text-[#E60023] mt-1">
                    {res.label}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    {res.context}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#FFF1F2]/60 border border-[#FECDD3]">
              <span className="text-xs uppercase tracking-widest text-[#E60023] font-bold block mb-2">
                The Core Challenge
              </span>
              <p className="text-sm text-[#475569] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0]">
              <span className="text-xs uppercase tracking-widest text-[#059669] font-bold block mb-2">
                The Performize Strategy
              </span>
              <p className="text-sm text-[#475569] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Services Deployed */}
          <div>
            <span className="text-xs uppercase tracking-widest text-[#0F172A] font-semibold block mb-3">
              Disciplines Deployed
            </span>
            <div className="flex flex-wrap gap-2">
              {project.services.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg bg-[#F4F6FA] border border-[#E2E8F0] text-xs text-[#0F172A] font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <a
              href={createWhatsAppUrl(`Hi Arman, I reviewed your Meta Ads case study for ${project.title}. I'd like to discuss scaling my brand with a similar approach.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(22,163,74,0.25)]"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Discuss on WhatsApp</span>
            </a>
            <button
              onClick={() => {
                onClose();
                onEnquireForProject(project.title);
              }}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#E60023] hover:bg-[#C8001E] text-white font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(230,0,35,0.28)] cursor-pointer"
            >
              <span>Build Strategy Like This</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
