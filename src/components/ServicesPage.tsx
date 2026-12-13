import React from 'react';
import { AGENCY_SERVICES, getServiceWhatsAppUrl } from '../data/agencyData';
import { ArrowUpRight, Check, Sparkles, Zap, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesPageProps {
  onEnquireForService: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onEnquireForService }) => {
  return (
    <div className="pt-32 pb-24 bg-[#FAFAFC] min-h-screen text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-[#E2E8F0] pb-12 mb-16"
        >
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#059669] font-semibold mb-3">
            <span>Capabilities &amp; Disciplines</span>
            <span className="text-[#64748B]">/ 9 Services</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] uppercase tracking-tight text-balance">
            Comprehensive Growth Infrastructure.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] via-[#FF1E38] to-[#F43F5E]">
              Zero Friction.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-[#475569] max-w-2xl font-normal leading-relaxed">
            From creative direction and bespoke web development to algorithmic paid acquisition and AI-driven CRM automation, we deploy the entire modern marketing stack under one roof.
          </p>
        </motion.div>

        {/* 9 Services Comprehensive Grid with Staggered Scroll Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENCY_SERVICES.map((s, idx) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/60 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-numbers text-xs font-bold text-[#64748B] group-hover:text-[#E60023] transition-colors">
                    {s.number}
                  </span>
                  <span className="text-[10px] uppercase font-mono-numbers tracking-widest text-[#047857] bg-[#ECFDF5] px-2.5 py-1 rounded border border-[#A7F3D0] font-semibold">
                    {s.impactMetric} {s.impactLabel.split(' ')[0]}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[#0F172A] group-hover:text-[#E60023] transition-colors mb-3">
                  {s.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                  {s.shortDescription}
                </p>

                {/* Deliverables */}
                <div className="space-y-2 border-t border-[#E2E8F0] pt-4 mb-6">
                  {s.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2 text-xs text-[#475569]">
                      <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={getServiceWhatsAppUrl(s.title, s.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(22,163,74,0.22)] active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Discuss on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => onEnquireForService(s.title)}
                  className="w-full py-2.5 rounded-xl bg-[#F4F6FA] group-hover:bg-[#E60023] text-[#0F172A] group-hover:text-white border border-[#E2E8F0] group-hover:border-[#E60023] font-display font-semibold text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95"
                >
                  <span>Enquire For {s.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
