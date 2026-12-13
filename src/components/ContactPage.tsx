import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { AGENCY_SERVICES, FOUNDER_PROFILE } from '../data/agencyData';
import { motion } from 'motion/react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    services: [] as string[],
    budget: '₹50,000 - ₹1,50,000 / mo',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (title: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(title)
        ? prev.services.filter(s => s !== title)
        : [...prev.services, title]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="pt-32 pb-24 bg-[#FAFAFC] min-h-screen text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border-b border-[#E2E8F0] pb-12 mb-16"
        >
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#059669] font-semibold mb-3">
            <span>Direct Access</span>
            <span className="text-[#64748B]">/ Project Inquiries</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] uppercase tracking-tight text-balance">
            Let's Make Your Brand{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] via-[#FF1E38] to-[#F43F5E]">
              Impossible To Ignore.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-[#475569] max-w-2xl font-normal leading-relaxed">
            Ready to discuss a project, scale paid acquisition, or engineer 24/7 AI lead automation?
            Fill out the brief below or connect directly via WhatsApp or email.
          </p>
        </motion.div>

        {/* 2-Column Split: Form (7 cols) + Direct Contact Info (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Intake Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-white border border-[#E2E8F0] shadow-lg"
          >
            {submitted ? (
              <div className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[#ECFDF5] text-[#059669] flex items-center justify-center mx-auto border border-[#A7F3D0]">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#0F172A]">
                  Inquiry Dispatched
                </h3>
                <p className="text-[#475569] text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-[#0F172A] font-semibold">{formData.fullName}</span>. Your brief has been routed to our senior strategy director. We will reply within 2 business hours.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`https://wa.me/${FOUNDER_PROFILE.whatsappNumber}?text=Hi%20Performize%2C%20I%20just%20submitted%20a%20project%20form%20for%20${encodeURIComponent(formData.companyName || 'our team')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Follow Up on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-[#F4F6FA] hover:bg-[#E2E8F0] text-[#475569] hover:text-[#0F172A] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#0F172A] uppercase">
                    Project Brief &amp; Discovery
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1">
                    Every project begins with understanding your commercial objectives.
                  </p>
                </div>

                {/* Service pills */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#475569] font-semibold mb-2">
                    Services Needed
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {AGENCY_SERVICES.map(s => {
                      const isChecked = formData.services.includes(s.title);
                      return (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => toggleService(s.title)}
                          className={`p-2 rounded-lg text-left text-xs font-medium border transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-[#E60023] text-white border-[#E60023] shadow-[0_4px_12px_rgba(230,0,35,0.28)]'
                              : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                          }`}
                        >
                          <span className="line-clamp-1">{s.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#475569] uppercase tracking-wider mb-1 font-semibold">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Marcus Sterling"
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#E60023] focus:bg-white focus:outline-none text-sm text-[#0F172A] placeholder-[#94A3B8] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#475569] uppercase tracking-wider mb-1 font-semibold">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sterling Dynamics"
                      value={formData.companyName}
                      onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#E60023] focus:bg-white focus:outline-none text-sm text-[#0F172A] placeholder-[#94A3B8] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#475569] uppercase tracking-wider mb-1 font-semibold">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="marcus@sterling.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#E60023] focus:bg-white focus:outline-none text-sm text-[#0F172A] placeholder-[#94A3B8] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#475569] uppercase tracking-wider mb-1 font-semibold">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 95280 74537"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#E60023] focus:bg-white focus:outline-none text-sm text-[#0F172A] placeholder-[#94A3B8] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#475569] uppercase tracking-wider mb-1 font-semibold">
                    Estimated Monthly Marketing Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={e => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#E60023] focus:bg-white focus:outline-none text-sm text-[#0F172A] transition-colors"
                  >
                    <option className="bg-white text-[#0F172A]">&lt; ₹50,000 / mo</option>
                    <option className="bg-white text-[#0F172A]">₹50,000 - ₹1,50,000 / mo</option>
                    <option className="bg-white text-[#0F172A]">₹1,50,000 - ₹5,00,000 / mo</option>
                    <option className="bg-white text-[#0F172A]">₹5,00,000+ / mo</option>
                    <option className="bg-white text-[#0F172A]">One-Off Sprint / Launch</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#475569] uppercase tracking-wider mb-1 font-semibold">
                    Project Scope &amp; Target Timeline
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your brand challenges, current monthly revenue or ad spend, and timeline..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#E60023] focus:bg-white focus:outline-none text-sm text-[#0F172A] placeholder-[#94A3B8] resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#E60023] hover:bg-[#C8001E] text-white font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_8px_22px_rgba(230,0,35,0.28)] flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Dispatching Brief...</span>
                  ) : (
                    <>
                      <span>Transmit Brief to Performize</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Direct Channels & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* WhatsApp Direct Card */}
            <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#16A34A] border border-[#A7F3D0] flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A]">
                    Fast-Track WhatsApp
                  </h3>
                  <span className="text-xs text-[#64748B]">Real-time dialogue</span>
                </div>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Need immediate answers? Start a direct chat with founder Arman Beg and our growth team. Average reply time is under 15 minutes during business hours.
              </p>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>Open WhatsApp Chat (+91 95280 74537)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Email & Phone Cards */}
            <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFF1F2] text-[#E60023] border border-[#FECDD3] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono-numbers uppercase text-[#64748B]">Direct Inquiries</span>
                  <a href={`mailto:${FOUNDER_PROFILE.email}`} className="font-display font-bold text-base text-[#0F172A] hover:text-[#E60023] block mt-0.5 transition-colors">
                    {FOUNDER_PROFILE.email}
                  </a>
                  <a href={`mailto:${FOUNDER_PROFILE.agencyEmail}`} className="text-xs text-[#64748B] hover:text-[#059669] block mt-0.5 transition-colors">
                    {FOUNDER_PROFILE.agencyEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono-numbers uppercase text-[#64748B]">Service Reach</span>
                  <div className="font-display font-semibold text-sm text-[#0F172A] mt-0.5">
                    Delhi NCR, Mumbai &amp; All India
                  </div>
                  <div className="text-xs text-[#64748B]">
                    Available for Remote &amp; Global Client Scaling
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono-numbers uppercase text-[#64748B]">SLA Guarantee</span>
                  <div className="text-xs text-[#0F172A] font-medium mt-0.5">
                    Response time usually within 1 hour
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    Monday – Saturday, 09:00 – 21:00 IST
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
