import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  TrendingDown,
  BarChart3,
  DollarSign,
  Users,
  Repeat,
  Target,
  PieChart,
  ShieldCheck,
  Layers,
  MessageCircle,
  Calendar,
  Building,
  CheckCircle2,
  ExternalLink,
  Globe,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon
} from 'lucide-react';
import { CASE_STUDY_REPORTS, PORTFOLIO_AGGREGATE_METRICS } from '../data/caseStudiesReportsData';

interface ResultsPageProps {
  onBackToHome?: () => void;
  onOpenEnquiry?: (serviceName?: string) => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = () => {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<
    'All Results' | 'E-commerce' | 'D2C' | 'Lead Generation' | 'Brand Awareness'
  >('All Results');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs: (
    | 'All Results'
    | 'E-commerce'
    | 'D2C'
    | 'Lead Generation'
    | 'Brand Awareness'
  )[] = ['All Results', 'E-commerce', 'D2C', 'Lead Generation', 'Brand Awareness'];

  const filteredReports = useMemo(() => {
    if (activeCategory === 'All Results') return CASE_STUDY_REPORTS;
    return CASE_STUDY_REPORTS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const activeReport = useMemo(() => {
    return CASE_STUDY_REPORTS.find((r) => r.id === selectedReportId) || null;
  }, [selectedReportId]);

  const proofImages = useMemo(() => {
    if (!activeReport?.screenshot) return [];
    if (activeReport.screenshot.images && activeReport.screenshot.images.length > 0) {
      return activeReport.screenshot.images;
    }
    if (activeReport.screenshot.image) {
      return [activeReport.screenshot.image];
    }
    return [];
  }, [activeReport]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight' && proofImages.length > 1) {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % proofImages.length : null));
      }
      if (e.key === 'ArrowLeft' && proofImages.length > 1) {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + proofImages.length) % proofImages.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, proofImages.length]);

  const handleSelectCaseStudy = (id: string) => {
    setSelectedReportId(id);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToListing = () => {
    setSelectedReportId(null);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-28 pb-28 bg-[#FAFAFC] min-h-screen text-[#0F172A] selection:bg-[#E60023] selection:text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* ========================================================= */}
        {/* VIEW 1: ALL CLIENTS RESULTS LISTING VIEW                   */}
        {/* ========================================================= */}
        {!activeReport ? (
          <div>
            {/* Header / Intro */}
            <div className="border-b border-[#E2E8F0] pb-12 mb-10">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#059669] font-semibold mb-3">
                <Layers className="w-4 h-4 text-[#059669]" />
                <span>
                  Audited Advertising Results · All {CASE_STUDY_REPORTS.length} Clients Included
                </span>
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] uppercase tracking-tight text-balance">
                Client Results &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] via-[#FF1E38] to-[#F43F5E]">
                  Performance Reports.
                </span>
              </h1>
              <p className="mt-5 text-sm sm:text-lg text-[#475569] max-w-3xl font-normal leading-relaxed">
                Extracted directly from verified Meta Ads Manager reports. Inspect audited ad spend,
                audience reach, frequencies, campaign breakdowns, and real ad-run proof screenshots
                across all {CASE_STUDY_REPORTS.length} client accounts.
              </p>

              {/* Portfolio Master Telemetry Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
                <div className="p-4 rounded-xl bg-[#FFF1F2]/60 border border-[#FECDD3]">
                  <span className="text-[11px] uppercase tracking-wider text-[#64748B] font-mono-numbers block mb-1">
                    Total Money Spent (All Portfolios)
                  </span>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#E60023] font-mono-numbers">
                    {PORTFOLIO_AGGREGATE_METRICS.totalMoneySpent}
                  </div>
                  <span className="text-[10px] text-[#64748B] font-mono-numbers mt-1 block">
                    {PORTFOLIO_AGGREGATE_METRICS.totalMoneySpentNote}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0]">
                  <span className="text-[11px] uppercase tracking-wider text-[#64748B] font-mono-numbers block mb-1">
                    Total Audience Reach Across Campaigns
                  </span>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#059669] font-mono-numbers">
                    {PORTFOLIO_AGGREGATE_METRICS.totalReach}
                  </div>
                  <span className="text-[10px] text-[#64748B] font-mono-numbers mt-1 block">
                    Unique verified consumers reached
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#EFF6FF]/60 border border-[#BFDBFE]">
                  <span className="text-[11px] uppercase tracking-wider text-[#64748B] font-mono-numbers block mb-1">
                    Average Campaign Frequency
                  </span>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#2563EB] font-mono-numbers">
                    {PORTFOLIO_AGGREGATE_METRICS.averageFrequency}
                  </div>
                  <span className="text-[10px] text-[#64748B] font-mono-numbers mt-1 block">
                    Optimal algorithmic exposure window
                  </span>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 mt-8 pt-4">
                {filterTabs.map((tab) => {
                  const count =
                    tab === 'All Results'
                      ? CASE_STUDY_REPORTS.length
                      : CASE_STUDY_REPORTS.filter((r) => r.category === tab).length;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveCategory(tab)}
                      className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                        activeCategory === tab
                          ? 'bg-[#E60023] text-white shadow-[0_6px_18px_rgba(230,0,35,0.28)]'
                          : 'bg-white text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1] shadow-xs'
                      }`}
                    >
                      <span>{tab}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono-numbers ${
                          activeCategory === tab
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F4F6FA] text-[#64748B]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results Grid: All Past Clients in Consistent Format */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReports.map((report, index) => (
                <div
                  key={report.id}
                  className="group rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
                >
                  {/* Top Brand Identity Header */}
                  <div className="p-6 pb-5 bg-gradient-to-b from-[#F8FAFC] to-white border-b border-[#E2E8F0] relative">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      {/* Company Logo */}
                      <div
                        className={`w-16 h-16 rounded-2xl p-2.5 flex items-center justify-center border transition-all duration-300 group-hover:scale-105 ${
                          report.darkLogo
                            ? 'bg-[#0F172A] border-[#1E293B] shadow-inner'
                            : 'bg-[#FFFFFF] border-[#E2E8F0] shadow-xs'
                        }`}
                      >
                        <img
                          src={report.logo}
                          alt={`${report.companyName} logo`}
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      {/* Category Badge & Client Number */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono-numbers text-[#64748B] px-2 py-0.5 rounded bg-[#F4F6FA] border border-[#E2E8F0]">
                          #{index + 1}
                        </span>
                        <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857]">
                          {report.category}
                        </span>
                      </div>
                    </div>

                    {/* Company Name */}
                    <h3 className="font-display font-extrabold text-2xl text-[#0F172A] group-hover:text-[#E60023] transition-colors leading-tight">
                      {report.companyName}
                    </h3>

                    {/* Company Tagline */}
                    <p className="text-xs text-[#059669] font-semibold mt-1 leading-snug">
                      {report.tagline}
                    </p>

                    {/* Highlight Metric Strip */}
                    <div className="mt-4 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2">
                      <span className="text-[10px] text-[#64748B] uppercase tracking-wider font-mono-numbers shrink-0">
                        Audited Result
                      </span>
                      <span className="text-xs font-bold font-mono-numbers text-[#0F172A] truncate">
                        {report.highlightStat}
                      </span>
                    </div>
                  </div>

                  {/* Card Body: Industry, Campaign Count, Overview & Metrics */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#64748B] mb-3 font-mono-numbers">
                        <span className="flex items-center gap-1.5 truncate max-w-[55%]">
                          <Building className="w-3.5 h-3.5 text-[#E60023] shrink-0" />
                          <span className="truncate">{report.industry}</span>
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{report.totalCampaigns || report.reportingPeriod}</span>
                        </span>
                      </div>

                      <p className="text-xs text-[#475569] line-clamp-3 leading-relaxed mb-6">
                        {report.performanceOverview}
                      </p>

                      {/* Quick 2-Metric Preview */}
                      <div className="grid grid-cols-2 gap-2.5 pb-6 mb-2 border-b border-[#E2E8F0]">
                        <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                          <span className="text-[10px] text-[#64748B] uppercase tracking-wider block font-mono-numbers">
                            Money Spent
                          </span>
                          <span className="text-sm font-bold font-mono-numbers text-[#E60023]">
                            {report.metrics.totalAmountSpent}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                          <span className="text-[10px] text-[#64748B] uppercase tracking-wider block font-mono-numbers">
                            Cost / Result
                          </span>
                          <span className="text-sm font-bold font-mono-numbers text-[#059669] truncate block">
                            {report.metrics.averageCostPerResult}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Pair: View Case Study + Website Button */}
                    <div className="flex items-center gap-2.5 pt-2">
                      <button
                        onClick={() => handleSelectCaseStudy(report.id)}
                        className="flex-1 py-3 px-3.5 rounded-xl bg-[#F4F6FA] hover:bg-[#E60023] text-[#0F172A] hover:text-white border border-[#E2E8F0] hover:border-[#E60023] font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer shadow-xs group-hover:shadow-[0_6px_18px_rgba(230,0,35,0.22)] active:scale-95 whitespace-nowrap"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4 text-[#E60023] group-hover:text-white transition-colors shrink-0" />
                      </button>

                      {report.websiteLink && (
                        <a
                          href={report.websiteLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="py-3 px-3.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE] font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 shrink-0 active:scale-95"
                          title={`Open ${report.companyName} website`}
                        >
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                          <span>Website</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* VIEW 2: CLIENT DETAIL TAB (METRICS + AD RUN PROOF)        */
          /* ========================================================= */
          <div className="animate-fadeIn">
            {/* Top Navigation: Back to Results */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E2E8F0]">
              <button
                onClick={handleBackToListing}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F4F6FA] border border-[#E2E8F0] hover:border-[#E60023] text-xs font-semibold uppercase tracking-wider text-[#0F172A] transition-all cursor-pointer active:scale-95 shadow-xs"
              >
                <ArrowLeft className="w-4 h-4 text-[#E60023]" />
                <span>Back to All {CASE_STUDY_REPORTS.length} Results</span>
              </button>

              <div className="flex items-center gap-3">
                {activeReport.websiteLink && (
                  <a
                    href={activeReport.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] transition-all"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <div className="hidden sm:flex items-center gap-2 text-xs font-mono-numbers text-[#64748B]">
                  <span>Status:</span>
                  <span className="text-[#059669] font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Audited Ad Account Data
                  </span>
                </div>
              </div>
            </div>

            {/* Client Header Card */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 mb-6 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-5">
                  <div
                    className={`w-20 h-20 rounded-2xl p-3 flex items-center justify-center border shrink-0 ${
                      activeReport.darkLogo
                        ? 'bg-[#0F172A] border-[#1E293B] shadow-inner'
                        : 'bg-[#FFFFFF] border-[#E2E8F0] shadow-xs'
                    }`}
                  >
                    <img
                      src={activeReport.logo}
                      alt={`${activeReport.companyName} logo`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFF1F2] border border-[#FECDD3] text-[#E60023]">
                        {activeReport.category}
                      </span>
                      <span className="text-xs text-[#64748B] font-mono-numbers">
                        {activeReport.industry}
                      </span>
                      {activeReport.websiteLink && (
                        <a
                          href={activeReport.websiteLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#2563EB] hover:underline font-mono-numbers"
                        >
                          <span>{activeReport.websiteLink}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
                      {activeReport.companyName}
                    </h1>
                    <p className="text-sm text-[#059669] font-semibold mt-1">
                      {activeReport.tagline}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] sm:text-right shrink-0">
                  <span className="text-[10px] text-[#64748B] uppercase tracking-wider font-mono-numbers block">
                    Execution Scale
                  </span>
                  <span className="text-sm font-bold font-mono-numbers text-[#0F172A]">
                    {activeReport.totalCampaigns || activeReport.reportingPeriod}
                  </span>
                  <span className="text-[11px] text-[#059669] font-mono-numbers font-semibold block mt-1">
                    {activeReport.highlightStat}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5">
                  <span className="text-xs font-mono-numbers text-[#059669] uppercase tracking-wider font-semibold block mb-1">
                    Campaign Objective
                  </span>
                  <p className="text-sm text-[#0F172A] font-medium leading-relaxed">
                    {activeReport.campaignObjective}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <span className="text-xs font-mono-numbers text-[#059669] uppercase tracking-wider font-semibold block mb-1">
                    Performance Overview
                  </span>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {activeReport.performanceOverview}
                  </p>
                </div>
              </div>
            </div>

            {/* Performance Summary: 6 Metric Cards */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-5 h-5 text-[#059669]" />
                <h2 className="font-display font-extrabold text-2xl text-[#0F172A] uppercase tracking-tight">
                  Performance Summary
                </h2>
                <span className="text-xs text-[#64748B] font-mono-numbers ml-2">
                  (Audited Account Metrics for {activeReport.companyName})
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/50 transition-colors shadow-xs">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span className="uppercase tracking-wider font-mono-numbers text-[11px]">
                      1. Total Results
                    </span>
                    <Target className="w-4 h-4 text-[#059669]" />
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#0F172A] font-mono-numbers tracking-tight">
                    {activeReport.metrics.totalResults}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1 font-mono-numbers truncate">
                    {activeReport.metrics.totalResultsLabel}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/50 transition-colors shadow-xs">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span className="uppercase tracking-wider font-mono-numbers text-[11px]">
                      2. Total Reach
                    </span>
                    <Users className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] font-mono-numbers tracking-tight">
                    {activeReport.metrics.totalReach}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1 font-mono-numbers">
                    Unique Accounts
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/50 transition-colors shadow-xs">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span className="uppercase tracking-wider font-mono-numbers text-[11px]">
                      3. Avg Frequency
                    </span>
                    <Repeat className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] font-mono-numbers tracking-tight">
                    {activeReport.metrics.averageFrequency}x
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1 font-mono-numbers">
                    Impressions / Account
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/50 transition-colors shadow-xs">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span className="uppercase tracking-wider font-mono-numbers text-[11px]">
                      4. Avg Cost / Result
                    </span>
                    <TrendingDown className="w-4 h-4 text-[#059669]" />
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#059669] font-mono-numbers tracking-tight">
                    {activeReport.metrics.averageCostPerResult}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1 font-mono-numbers">
                    Cost Efficiency
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/50 transition-colors shadow-xs">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span className="uppercase tracking-wider font-mono-numbers text-[11px]">
                      5. Total Budget
                    </span>
                    <PieChart className="w-4 h-4 text-[#059669]" />
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#0F172A] font-mono-numbers tracking-tight truncate">
                    {activeReport.metrics.totalBudget || 'Data Not Available'}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1 font-mono-numbers">
                    Allocated Budget
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#E60023]/50 transition-colors shadow-xs">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span className="uppercase tracking-wider font-mono-numbers text-[11px]">
                      6. Total Spent
                    </span>
                    <DollarSign className="w-4 h-4 text-[#E60023]" />
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#E60023] font-mono-numbers tracking-tight truncate">
                    {activeReport.metrics.totalAmountSpent}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1 font-mono-numbers">
                    Verified Ad Spend
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* REAL ADS RUN PROOF SCREENSHOTS (META ADS MANAGER)        */}
            {/* ========================================================= */}
            {proofImages.length > 0 && activeReport.screenshot && (
              <div className="p-6 sm:p-10 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm mb-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E2E8F0]">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#059669] font-semibold mb-1.5">
                      <ImageIcon className="w-4 h-4" />
                      <span>Real Ad Run Proof Screenshots · Verified Account</span>
                    </div>
                    <h2 className="font-display font-extrabold text-2xl text-[#0F172A] uppercase tracking-tight">
                      {activeReport.companyName} · Meta Ads Manager Proof
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1 font-mono-numbers">
                      {activeReport.screenshot.caption}
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-mono-numbers text-[#047857] font-semibold shrink-0">
                    {proofImages.length}{' '}
                    {proofImages.length === 1 ? 'Verified Screenshot' : 'Verified Screenshots'} ·
                    Click to Zoom
                  </span>
                </div>

                <div
                  className={`grid gap-6 ${
                    proofImages.length === 1 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
                  }`}
                >
                  {proofImages.map((imgSrc, idx) => (
                    <div
                      key={imgSrc}
                      onClick={() => setLightboxIndex(idx)}
                      className="group/proof relative rounded-xl overflow-hidden border border-[#E2E8F0] hover:border-[#E60023]/60 bg-white cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-[11px] font-mono-numbers">
                        <span className="text-[#0F172A] font-semibold flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                          Meta Ads Manager · Proof #{idx + 1} of {proofImages.length}
                        </span>
                        <span className="text-[#64748B] group-hover/proof:text-[#E60023] flex items-center gap-1 transition-colors">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Enlarge</span>
                        </span>
                      </div>
                      <div className="p-2 bg-[#F4F6FA]">
                        <img
                          src={imgSrc}
                          alt={`${activeReport.companyName} Meta Ads Manager proof screenshot ${idx + 1}`}
                          className="w-full h-auto rounded-lg object-contain transition-transform duration-300 group-hover/proof:scale-[1.01]"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Performance Charts & Budget Analysis Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              {/* Left Column: 4 Performance Trend Charts (8 cols) */}
              <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E2E8F0]">
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-[#0F172A] uppercase tracking-tight">
                      Performance Trends
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Visualized progression across campaign delivery cycles for{' '}
                      {activeReport.companyName}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono-numbers uppercase tracking-wider bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] font-semibold">
                    4-Cycle Verification
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Chart 1: Results */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-mono-numbers text-[#64748B] uppercase tracking-wider">
                        Results Over Time
                      </span>
                      <span className="text-[#059669] font-mono-numbers font-bold">
                        {activeReport.charts.trends[
                          activeReport.charts.trends.length - 1
                        ].results.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-32 flex items-end gap-2 pt-2">
                      {activeReport.charts.trends.map((t, idx) => {
                        const max = Math.max(
                          ...activeReport.charts.trends.map((item) => item.results)
                        );
                        const pct = max > 0 ? Math.max((t.results / max) * 100, 10) : 10;
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 group/bar">
                            <div className="w-full bg-[#E2E8F0] rounded-t-md h-28 relative flex items-end overflow-hidden">
                              <div
                                style={{ height: `${pct}%` }}
                                className="w-full bg-gradient-to-t from-[#E60023] to-[#FF1E38] rounded-t-md group-hover/bar:brightness-110 transition-all duration-500"
                              />
                            </div>
                            <span className="text-[10px] text-[#64748B] font-mono-numbers truncate max-w-full">
                              {t.period}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Chart 2: Reach Trends */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-mono-numbers text-[#64748B] uppercase tracking-wider">
                        Reach Trends
                      </span>
                      <span className="text-[#2563EB] font-mono-numbers font-bold">
                        {(
                          activeReport.charts.trends[activeReport.charts.trends.length - 1].reach /
                          1000
                        ).toFixed(0)}
                        K
                      </span>
                    </div>
                    <div className="h-32 flex items-end gap-2 pt-2">
                      {activeReport.charts.trends.map((t, idx) => {
                        const max = Math.max(
                          ...activeReport.charts.trends.map((item) => item.reach)
                        );
                        const pct = max > 0 ? Math.max((t.reach / max) * 100, 10) : 10;
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 group/bar">
                            <div className="w-full bg-[#E2E8F0] rounded-t-md h-28 relative flex items-end overflow-hidden">
                              <div
                                style={{ height: `${pct}%` }}
                                className="w-full bg-gradient-to-t from-[#2563EB] to-[#38BDF8] rounded-t-md group-hover/bar:brightness-110 transition-all duration-500"
                              />
                            </div>
                            <span className="text-[10px] text-[#64748B] font-mono-numbers truncate max-w-full">
                              {t.period}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Chart 3: Amount Spent Over Time */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-mono-numbers text-[#64748B] uppercase tracking-wider">
                        Spend Progression
                      </span>
                      <span className="text-[#E60023] font-mono-numbers font-bold">
                        {activeReport.metrics.totalAmountSpent}
                      </span>
                    </div>
                    <div className="h-32 flex items-end gap-2 pt-2">
                      {activeReport.charts.trends.map((t, idx) => {
                        const max = Math.max(
                          ...activeReport.charts.trends.map((item) => item.spent)
                        );
                        const pct = max > 0 ? Math.max((t.spent / max) * 100, 10) : 10;
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 group/bar">
                            <div className="w-full bg-[#E2E8F0] rounded-t-md h-28 relative flex items-end overflow-hidden">
                              <div
                                style={{ height: `${pct}%` }}
                                className="w-full bg-gradient-to-t from-[#B91C1C] to-[#E60023] rounded-t-md group-hover/bar:brightness-110 transition-all duration-500"
                              />
                            </div>
                            <span className="text-[10px] text-[#64748B] font-mono-numbers truncate max-w-full">
                              {t.period}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Chart 4: Cost Per Result Trends */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-mono-numbers text-[#64748B] uppercase tracking-wider">
                        Cost Per Result (CPR)
                      </span>
                      <span className="text-[#059669] font-mono-numbers font-bold truncate ml-2">
                        {activeReport.metrics.averageCostPerResult}
                      </span>
                    </div>
                    <div className="h-32 flex items-end gap-2 pt-2">
                      {activeReport.charts.trends.map((t, idx) => {
                        const max = Math.max(...activeReport.charts.trends.map((item) => item.cpr));
                        const pct = max > 0 ? Math.max((t.cpr / max) * 100, 10) : 10;
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 group/bar">
                            <div className="w-full bg-[#E2E8F0] rounded-t-md h-28 relative flex items-end overflow-hidden">
                              <div
                                style={{ height: `${pct}%` }}
                                className="w-full bg-gradient-to-t from-[#059669] to-[#10B981] rounded-t-md group-hover/bar:brightness-110 transition-all duration-500"
                              />
                            </div>
                            <span className="text-[10px] text-[#64748B] font-mono-numbers truncate max-w-full">
                              {t.period}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Budget Analysis */}
              <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E2E8F0]">
                    <PieChart className="w-4 h-4 text-[#059669]" />
                    <h3 className="font-display font-extrabold text-xl text-[#0F172A] uppercase tracking-tight">
                      Budget Analysis
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[11px] text-[#64748B] uppercase tracking-wider font-mono-numbers block mb-1">
                        Allocated Budget
                      </span>
                      <div className="font-display font-bold text-xl text-[#0F172A] font-mono-numbers truncate">
                        {activeReport.metrics.totalBudget || 'Data Not Available'}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FFF1F2]/50 border border-[#FECDD3]">
                      <span className="text-[11px] text-[#64748B] uppercase tracking-wider font-mono-numbers block mb-1">
                        Actual Amount Spent
                      </span>
                      <div className="font-display font-bold text-xl text-[#E60023] font-mono-numbers truncate">
                        {activeReport.metrics.totalAmountSpent}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#ECFDF5]/50 border border-[#A7F3D0]">
                      <span className="text-[11px] text-[#64748B] uppercase tracking-wider font-mono-numbers block mb-1">
                        Remaining Budget
                      </span>
                      <div className="font-display font-bold text-xl text-[#059669] font-mono-numbers truncate">
                        {activeReport.metrics.remainingBudget || 'Data Not Available'}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] text-[#64748B] uppercase tracking-wider font-mono-numbers">
                          Budget Utilization
                        </span>
                        <span className="font-bold text-sm text-[#0F172A] font-mono-numbers">
                          {activeReport.metrics.budgetUtilization || 'Data Not Available'}
                        </span>
                      </div>
                      <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                        <div
                          style={{
                            width: activeReport.metrics.budgetUtilization
                              ? activeReport.metrics.budgetUtilization
                              : '85%'
                          }}
                          className="h-full bg-gradient-to-r from-[#E60023] to-[#10B981] rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E2E8F0] mt-6">
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>Every rupee &amp; dollar mapped directly to audited campaign proofs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Performance Breakdown Table */}
            {activeReport.screenshot && activeReport.screenshot.anonymizedAdSets && (
              <div className="p-6 sm:p-10 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm mb-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E2E8F0]">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#059669] font-semibold mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Audited Campaign Ledger</span>
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-[#0F172A] uppercase tracking-tight">
                      {activeReport.companyName} · Campaign Breakdown
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">
                      Verified campaign figures extracted directly from Meta Ads Manager reports.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono-numbers">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                        <th className="pb-3 font-semibold uppercase pr-4">Campaign / Ad Set</th>
                        <th className="pb-3 font-semibold uppercase pr-4">Results Delivered</th>
                        <th className="pb-3 font-semibold uppercase pr-4">Cost / Result</th>
                        <th className="pb-3 font-semibold uppercase pr-4">Reach</th>
                        <th className="pb-3 font-semibold uppercase">Amount Spent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {activeReport.screenshot.anonymizedAdSets.map((adSet, idx) => (
                        <tr key={idx} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="py-3.5 pr-4 text-[#0F172A] font-semibold">
                            {adSet.label}
                          </td>
                          <td className="py-3.5 pr-4 text-[#059669] font-bold">{adSet.results}</td>
                          <td className="py-3.5 pr-4 text-[#475569]">{adSet.cpr}</td>
                          <td className="py-3.5 pr-4 text-[#475569]">{adSet.reach}</td>
                          <td className="py-3.5 text-[#E60023] font-semibold">{adSet.spend}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Contact Performize CTA */}
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white via-[#F8FAFC] to-white border border-[#E2E8F0] relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#E60023]/6 rounded-full blur-[140px] pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                  <span className="text-xs font-mono-numbers uppercase tracking-[0.22em] text-[#059669] font-semibold block mb-2">
                    Ready to Scale With Similar Metrics?
                  </span>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
                    Deploy Next-Gen Performance Marketing for Your Brand
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 max-w-xl">
                    Every strategy is customized to your unit economics, profit margins, and target
                    customer acquisition cost.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={handleBackToListing}
                    className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F4F6FA] text-xs font-bold uppercase tracking-wider text-[#0F172A] border border-[#E2E8F0] transition-all cursor-pointer shadow-xs"
                  >
                    ← Back to All Results
                  </button>

                  <a
                    href={`https://wa.me/919528074537?text=Hi%20Arman%2C%20I%20reviewed%20the%20${encodeURIComponent(
                      activeReport.companyName
                    )}%20results%20and%20would%20like%20to%20discuss%20scaling%20my%20business%20campaigns.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E60023] hover:bg-[#C8001E] text-white font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_8px_22px_rgba(230,0,35,0.28)] cursor-pointer active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire About {activeReport.companyName} Blueprint</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* FULLSCREEN LIGHTBOX MODAL FOR AD RUN PROOF SCREENSHOTS    */}
      {/* ========================================================= */}
      {lightboxIndex !== null && activeReport && proofImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/88 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between mb-4 text-xs font-mono-numbers"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-white">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span className="font-bold">{activeReport.companyName}</span>
              <span className="text-slate-300">
                · Proof {lightboxIndex + 1} of {proofImages.length}
              </span>
            </div>
            <button
              onClick={() => setLightboxIndex(null)}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#E60023] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close proof viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-6xl max-h-[82vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {proofImages.length > 1 && (
              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + proofImages.length) % proofImages.length)
                }
                className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-white hover:bg-[#E60023] border border-[#E2E8F0] text-[#0F172A] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                aria-label="Previous proof screenshot"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={proofImages[lightboxIndex]}
              alt={`${activeReport.companyName} Meta Ads Manager proof ${lightboxIndex + 1}`}
              className="max-w-full max-h-[82vh] rounded-xl border border-white/20 shadow-2xl object-contain bg-white"
            />

            {proofImages.length > 1 && (
              <button
                onClick={() => setLightboxIndex((lightboxIndex + 1) % proofImages.length)}
                className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-white hover:bg-[#E60023] border border-[#E2E8F0] text-[#0F172A] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                aria-label="Next proof screenshot"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
