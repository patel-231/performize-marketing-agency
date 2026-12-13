import React from 'react';
import { Flame, Shield, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface PhilosophySectionProps {
  onStartProject: () => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ onStartProject }) => {
  return (
    <section className="py-24 sm:py-32 bg-white border-b border-[#E2E8F0] relative overflow-hidden">
      {/* Soft ambient crimson tint */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#E60023]/6 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#E60023] font-bold mb-3"
        >
          <span>Agency Philosophy</span>
          <span className="text-[#64748B]">/ 04</span>
        </motion.div>

        {/* Oversized Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-8"
          >
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] uppercase leading-[1.08] tracking-tight">
              We Don't Follow Trends.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] via-[#FF1E38] to-[#F43F5E]">
                We Engineer Attention.
              </span>
            </h2>

            <p className="mt-8 text-lg text-[#475569] max-w-2xl leading-relaxed">
              Digital noise has reached saturation. The human brain filters out 99% of advertisements
              it encounters daily. The only currency that converts into enduring valuation is radical
              memorability paired with scientific distribution.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col justify-center"
          >
            <div className="p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] relative shadow-md hover:border-[#E60023]/40 transition-colors">
              <span className="text-xs uppercase tracking-widest text-[#059669] font-mono-numbers font-bold">
                Guiding Doctrine
              </span>
              <p className="font-display text-xl font-bold text-[#0F172A] mt-3 leading-snug">
                "If it feels comfortable, it will be forgotten. If it commands conviction, it will scale."
              </p>
              <div className="mt-6 pt-6 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span>Performize Creative Directorate</span>
                <span className="text-[#E60023]">✦</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Track Record Affirmation */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 pt-12 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#059669]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs uppercase font-mono-numbers text-[#059669] tracking-wider block mb-2 font-bold">
              Verified Scale
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] font-mono-numbers">
              30+ Brands
            </div>
            <p className="text-xs text-[#475569] mt-2 leading-relaxed">
              Partnered and scaled across e-commerce, D2C, education, and high-ticket service verticals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#E60023]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs uppercase font-mono-numbers text-[#E60023] tracking-wider block mb-2 font-bold">
              Capital Deployed
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] font-mono-numbers">
              ₹10 Cr+
            </div>
            <p className="text-xs text-[#475569] mt-2 leading-relaxed">
              Ad spend managed across paid advertising campaigns with verified conversion tracking.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs uppercase font-mono-numbers text-[#2563EB] tracking-wider block mb-2 font-bold">
              Execution Track Record
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] font-mono-numbers">
              30+ Campaigns
            </div>
            <p className="text-xs text-[#475569] mt-2 leading-relaxed">
              High-converting funnels run &amp; managed with 24/7 automated lead routing and CAPI tracking.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
