import React from 'react';
import { X, Play, Volume2, Sparkles, ArrowUpRight } from 'lucide-react';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartProject: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({
  isOpen,
  onClose,
  onStartProject
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-900/65 backdrop-blur-lg animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden my-auto text-[#0F172A]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#E60023] text-[#0F172A] hover:text-white border border-[#E2E8F0] flex items-center justify-center transition-colors cursor-pointer shadow-md"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video / Visual Container */}
        <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden group">
          <img
            src="/assets/images/agency_production_studio_1793790556606.jpg"
            alt="Performize Agency Cinema Workstation and Creative Production Studio"
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />

          {/* Localized theater scrim for legibility over dark production photo */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#E60023]/25 via-transparent to-transparent mix-blend-screen" />

          {/* Central Play overlay simulation */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-[#E60023] text-white flex items-center justify-center shadow-[0_0_50px_rgba(230,0,35,0.65)] scale-100 hover:scale-110 transition-transform cursor-pointer">
              <Play className="w-8 h-8 fill-white ml-1" />
            </div>

            <div className="mt-6">
              <span className="px-3 py-1 rounded-full bg-white/95 text-[11px] font-mono-numbers text-[#059669] font-semibold uppercase tracking-widest border border-[#E2E8F0] shadow-xs">
                Agency Reel 2026 · Sound ON
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight text-white mt-3">
                Non-Conformist Velocity
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-md mx-auto mt-2">
                Featuring highlights across Cypher Financial, Aura Luxury, and Nexus Autonomous Workflows.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="p-6 bg-white border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#475569]">
            <Volume2 className="w-4 h-4 text-[#059669]" />
            <span>Master audio mixed for high-impact commercial playback</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="px-6 py-2.5 rounded-full bg-[#E60023] hover:bg-[#C8001E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-[0_6px_18px_rgba(230,0,35,0.25)]"
          >
            <span>Commission Creative Like This</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
