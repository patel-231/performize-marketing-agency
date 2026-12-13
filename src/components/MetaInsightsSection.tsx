import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, ShieldCheck, TrendingDown, TrendingUp, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { VERIFIED_CAMPAIGN_PROOFS, ProofItem } from '../data/proofsData';

export const MetaInsightsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cpl' | 'campaigns' | 'proofs'>('cpl');
  const [selectedProof, setSelectedProof] = useState<ProofItem | null>(null);
  const [proofFilter, setProofFilter] = useState<'all' | 'ecommerce' | 'leads' | 'app' | 'google-ads' | 'overview'>('all');

  // IntersectionObserver state to trigger animations when scrolled into view
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [animTriggerKey, setAnimTriggerKey] = useState(0);

  // Animated Numbers State
  const [impressionsVal, setImpressionsVal] = useState(0);
  const [leadCostVal, setLeadCostVal] = useState(95.0);
  const [purchasesVal, setPurchasesVal] = useState(0);
  const [clickCostVal, setClickCostVal] = useState(18.5);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setAnimTriggerKey(k => k + 1);
        } else {
          setIsInView(false);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Smooth easing counter for increments and decrements
  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 1800; // ms

    // EaseOutExpo curve
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    let frameId: number;
    const updateCounters = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);

      // Increment: Impressions from 0.00 to 4.99
      setImpressionsVal(0 + (4.99 - 0) * eased);

      // Decrement: Lowest Lead Acquisition from ₹95.00 down to ₹2.85
      setLeadCostVal(95.0 - (95.0 - 2.85) * eased);

      // Increment: Purchases from 0 to 390
      setPurchasesVal(Math.round(0 + (390 - 0) * eased));

      // Decrement: Lowest Click Cost from ₹18.50 down to ₹0.48
      setClickCostVal(18.5 - (18.5 - 0.48) * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCounters);
      }
    };

    frameId = requestAnimationFrame(updateCounters);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, animTriggerKey]);

  // Cost per lead benchmarks from pages 1, 14, 19, 25, 26, 34
  const cplBenchmarks = [
    { category: 'BTS & Restaurant Engagement', cost: '₹2.85', baseline: '₹18.00', reduction: '84% Cheaper', metric: 'Per Conversation' },
    { category: 'High-Intent Qualified Form Leads', cost: '₹9.95', baseline: '₹65.00', reduction: '85% Cheaper', metric: 'Per Qualified Lead' },
    { category: 'Direct WhatsApp Leads', cost: '₹12.25', baseline: '₹45.00', reduction: '73% Cheaper', metric: 'Per Direct Inbound' },
    { category: 'Real Estate & Delhi NCR Inbound', cost: '₹25.37', baseline: '₹95.00', reduction: '73% Cheaper', metric: 'Per Form Lead' },
    { category: 'Dental & Clinic Appointments', cost: '₹26.93', baseline: '₹80.00', reduction: '66% Cheaper', metric: 'Per Patient Lead' },
    { category: 'Study Abroad & Visa Consultation', cost: '₹39.24', baseline: '₹140.00', reduction: '72% Cheaper', metric: 'Per Consultation' }
  ];

  // Real campaign ledger directly from screenshots
  const verifiedCampaignLedger = [
    {
      campaign: 'Vaani / Cher Brand Video & Creative Scale (Page 35, 429 Campaigns)',
      results: '36,462 Clicks',
      costPerResult: '₹0.48 – ₹1.64 CPC',
      impressions: '4,990,420',
      reach: '2,787,388',
      spend: '₹59,740.71',
      badge: '4.99M Impressions'
    },
    {
      campaign: 'Ram Dashboard eCommerce Purchase Scale (Page 5)',
      results: '388 Purchases',
      costPerResult: '₹1,595 – ₹2,248 / Purchase',
      impressions: '3,866,974',
      reach: '2,185,550',
      spend: '₹7,86,360.71',
      badge: '₹7.86L Spend'
    },
    {
      campaign: 'Karpasaonline eCommerce Retargeting (Page 2)',
      results: '2,896 Adds to Cart',
      costPerResult: '₹0.96 / Add to Cart',
      impressions: '113,407 Reach',
      reach: '113,407',
      spend: '₹2,767.06',
      badge: '₹0.96 ATC'
    },
    {
      campaign: 'BTS 1st Anniversary Engagement (Page 26)',
      results: '47 Inquiries',
      costPerResult: '₹2.85 / Message',
      impressions: '3,033',
      reach: '1,878',
      spend: '₹133.75',
      badge: '₹2.85 / Inquiry'
    },
    {
      campaign: 'Le Cafe Crush Dining Inbound (Page 27)',
      results: '97 Inquiries',
      costPerResult: '₹9.31 / Message',
      impressions: '23,350',
      reach: '15,995',
      spend: '₹903.50',
      badge: '₹9.31 / Lead'
    },
    {
      campaign: 'Delhi NCR & Pan-India Lead Gen Forms (Page 34)',
      results: '368 Form Leads',
      costPerResult: '₹25.37 – ₹63.94 / Lead',
      impressions: '190,400',
      reach: '135,063',
      spend: '₹26,494.57',
      badge: '₹25.37 / Lead'
    },
    {
      campaign: 'Study Visa & Admissions Global Funnel (Page 1)',
      results: '417 Conversations',
      costPerResult: '₹39.24 / Lead',
      impressions: '1,293,670',
      reach: '693,382',
      spend: '₹1,34,034.28',
      badge: '1.29M Impressions'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="meta-insights"
      className="py-24 sm:py-32 bg-white border-b border-[#E2E8F0] relative overflow-hidden"
    >
      {/* Background soft ambient light */}
      <div className="absolute top-1/3 left-1/4 w-[36rem] h-[24rem] bg-[#E60023]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[28rem] h-[20rem] bg-[#059669]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#E2E8F0] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#059669] font-bold mb-3">
              <ShieldCheck className="w-4 h-4 text-[#059669]" />
              <span>Verified Campaign Performance</span>
              <span className="text-[#64748B]">· Audited Account Data</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] uppercase tracking-tight">
              Real Data. Real Returns.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] via-[#FF1E38] to-[#F43F5E]">
                Zero Hype.
              </span>
            </h2>
          </div>
          <p className="text-xs text-[#64748B] max-w-sm font-mono-numbers">
            Extracted directly from live advertising account campaigns. Numbers and graphs animate automatically as you scroll into view.
          </p>
        </div>

        {/* 4 High-Impact KPI Proof Strips with Animated Increments and Decrements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {/* Card 1: INCREMENT (0 -> 4.99M+) */}
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#E60023]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs font-mono-numbers text-[#64748B] uppercase tracking-wider block mb-1">
              Total Ad Impressions
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] font-mono-numbers tracking-tight">
              {impressionsVal.toFixed(2)}M+
            </div>
            <div className="text-[11px] text-[#059669] font-mono-numbers font-semibold mt-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>2.78M Unique Accounts Reached</span>
            </div>
          </div>

          {/* Card 2: DECREMENT (₹95.00 -> ₹2.85) */}
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#059669]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs font-mono-numbers text-[#64748B] uppercase tracking-wider block mb-1">
              Lowest Lead Acquisition
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#059669] font-mono-numbers tracking-tight">
              ₹{leadCostVal.toFixed(2)}
            </div>
            <div className="text-[11px] text-[#475569] font-mono-numbers mt-2 flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5 text-[#059669]" />
              <span>Reduced to ₹2.85 / Inbound Message</span>
            </div>
          </div>

          {/* Card 3: INCREMENT (0 -> 390+) */}
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#E60023]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs font-mono-numbers text-[#64748B] uppercase tracking-wider block mb-1">
              Verified Website Purchases
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#E60023] font-mono-numbers tracking-tight">
              {purchasesVal}+
            </div>
            <div className="text-[11px] text-[#475569] font-mono-numbers mt-2 flex items-center gap-1">
              <span>Across ₹7,86,360 Spend (Page 5)</span>
            </div>
          </div>

          {/* Card 4: DECREMENT (₹18.50 -> ₹0.48) */}
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB]/45 hover:bg-white hover:shadow-md transition-all">
            <span className="text-xs font-mono-numbers text-[#64748B] uppercase tracking-wider block mb-1">
              Lowest Click Cost (CPC)
            </span>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] font-mono-numbers tracking-tight">
              ₹{clickCostVal.toFixed(2)}
            </div>
            <div className="text-[11px] text-[#2563EB] font-mono-numbers font-semibold mt-2 flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>Reduced to ₹0.48 on 36.4K Clicks</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-1.5 p-1 bg-[#F4F6FA] border border-[#E2E8F0] rounded-xl overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('cpl')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'cpl'
                  ? 'bg-[#E60023] text-white shadow-[0_4px_14px_rgba(230,0,35,0.28)]'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              1. Cost-Per-Lead (CPL) Benchmarks
            </button>
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'campaigns'
                  ? 'bg-[#E60023] text-white shadow-[0_4px_14px_rgba(230,0,35,0.28)]'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              2. Verified Campaign Ledger
            </button>
            <button
              onClick={() => setActiveTab('proofs')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'proofs'
                  ? 'bg-[#E60023] text-white shadow-[0_4px_14px_rgba(230,0,35,0.28)]'
                  : 'text-[#059669] hover:text-[#0F172A] hover:bg-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>3. Live Proof Screenshots ({VERIFIED_CAMPAIGN_PROOFS.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-numbers text-[#64748B]">
            <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
            <span>Interactive Data Visualizer</span>
          </div>
        </div>

        {/* TAB 1: Cost Per Lead Benchmarks */}
        {activeTab === 'cpl' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#FAFAFC] border border-[#E2E8F0] shadow-sm animate-fadeIn">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[#64748B] font-mono-numbers">
                Acquisition Cost Efficiency
              </span>
              <h3 className="font-display font-bold text-2xl text-[#0F172A] mt-1">
                How Performize Crushes Industry Cost-Per-Lead Benchmarks
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cplBenchmarks.map((b) => (
                <div
                  key={b.category}
                  className="p-6 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#059669]/50 hover:shadow-md transition-all space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-base text-[#0F172A]">
                      {b.category}
                    </h4>
                    <span className="px-2.5 py-1 rounded bg-[#059669] text-white text-[10px] font-bold font-mono-numbers uppercase shrink-0">
                      {b.reduction}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                      <span className="text-[10px] uppercase text-[#64748B] block">Industry Baseline</span>
                      <span className="font-mono-numbers text-sm text-[#64748B] line-through">{b.baseline}</span>
                    </div>

                    <div className="p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0]">
                      <span className="text-[10px] uppercase text-[#047857] block font-bold">Performize Result</span>
                      <span className="font-mono-numbers font-extrabold text-lg text-[#047857]">{b.cost}</span>
                    </div>
                  </div>

                  <span className="text-xs text-[#64748B] block font-mono-numbers">
                    Verified Metric: {b.metric}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Raw Verified Campaign Ledger */}
        {activeTab === 'campaigns' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm animate-fadeIn overflow-x-auto">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[#64748B] font-mono-numbers">
                Full Ads Manager Transparency Log
              </span>
              <h3 className="font-display font-bold text-2xl text-[#0F172A] mt-1">
                Audited Campaign Performance Ledger
              </h3>
            </div>

            <table className="w-full text-left text-xs font-mono-numbers min-w-[700px]">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#64748B] uppercase tracking-wider">
                  <th className="py-3 px-4">Campaign Name / Scope</th>
                  <th className="py-3 px-4">Results</th>
                  <th className="py-3 px-4">Cost / Result</th>
                  <th className="py-3 px-4">Impressions</th>
                  <th className="py-3 px-4">Reach</th>
                  <th className="py-3 px-4">Total Spent</th>
                  <th className="py-3 px-4">Key Milestone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {verifiedCampaignLedger.map((row) => (
                  <tr key={row.campaign} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#0F172A] font-sans max-w-xs">
                      {row.campaign}
                    </td>
                    <td className="py-4 px-4 text-[#059669] font-bold">
                      {row.results}
                    </td>
                    <td className="py-4 px-4 text-[#E60023] font-semibold">
                      {row.costPerResult}
                    </td>
                    <td className="py-4 px-4 text-[#475569]">
                      {row.impressions}
                    </td>
                    <td className="py-4 px-4 text-[#475569]">
                      {row.reach}
                    </td>
                    <td className="py-4 px-4 text-[#0F172A] font-semibold">
                      {row.spend}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[10px] text-[#047857] font-semibold">
                        {row.badge}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: Live Real Campaign Proof Screenshots */}
        {activeTab === 'proofs' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#FAFAFC] border border-[#E2E8F0] shadow-sm animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-[#E2E8F0] pb-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#059669] font-mono-numbers font-bold">
                  Uncut Live Proof Ledger
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] uppercase tracking-tight mt-1">
                  Verified Campaign Dashboard Snapshots
                </h3>
                <p className="text-xs text-[#64748B] mt-1 max-w-2xl">
                  Actual live account snapshots showing verified client campaigns, cost-per-lead, adds-to-cart, purchase ROAS, and volume benchmarks. Click any screenshot to inspect full resolution.
                </p>
              </div>

              {/* Sub-Category Filter */}
              <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto self-start sm:self-auto max-w-full shadow-xs">
                {[
                  { id: 'all', label: 'All Proofs' },
                  { id: 'ecommerce', label: 'E-Commerce' },
                  { id: 'leads', label: 'Leads & Messages' },
                  { id: 'app', label: 'App Installs' },
                  { id: 'overview', label: 'Overviews' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setProofFilter(f.id as any)}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      proofFilter === f.id
                        ? 'bg-[#E60023] text-white shadow-[0_4px_12px_rgba(230,0,35,0.28)]'
                        : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F6FA]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Proofs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {VERIFIED_CAMPAIGN_PROOFS.filter(
                (p) => proofFilter === 'all' || p.category === proofFilter
              ).map((proof) => (
                <div
                  key={proof.id}
                  onClick={() => setSelectedProof(proof)}
                  className="group relative rounded-xl border border-[#E2E8F0] bg-white overflow-hidden hover:border-[#E60023]/50 hover:shadow-[0_12px_32px_rgba(15,23,42,0.1)] transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Image container */}
                  <div className="relative aspect-[16/10] bg-[#F4F6FA] overflow-hidden">
                    <img
                      src={proof.file}
                      alt={proof.caption}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
                    
                    {/* Hover Zoom Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/35 backdrop-blur-[2px]">
                      <div className="px-3.5 py-1.5 rounded-lg bg-[#E60023] text-white text-xs font-bold font-mono-numbers flex items-center gap-1.5 shadow-lg">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Data</span>
                      </div>
                    </div>

                    {/* Category pill */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded bg-white/95 backdrop-blur-md border border-[#E2E8F0] text-[9px] font-mono-numbers uppercase text-[#0F172A] font-bold shadow-xs">
                        {proof.category}
                      </span>
                    </div>
                  </div>

                  {/* Caption & Context */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-[#0F172A] font-sans font-medium line-clamp-2 leading-relaxed">
                      {proof.caption}
                    </p>
                    <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[10px] font-mono-numbers text-[#64748B]">
                      <span>Ads Manager Certified</span>
                      <span className="text-[#E60023] font-semibold group-hover:translate-x-0.5 transition-transform">
                        View Detail &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal for Full-Resolution Proof Inspection */}
        {selectedProof && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-md animate-fadeIn"
            onClick={() => setSelectedProof(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  <span className="text-xs uppercase font-mono-numbers text-[#059669] font-bold">
                    Verified Ads Manager Proof · {selectedProof.category.toUpperCase()}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProof(null)}
                  className="p-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#64748B] hover:text-[#E60023] hover:border-[#E60023] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Full Image Container */}
              <div className="p-3 sm:p-4 bg-[#F4F6FA] max-h-[70vh] overflow-auto flex items-center justify-center">
                <img
                  src={selectedProof.file}
                  alt={selectedProof.caption}
                  className="max-h-[65vh] w-auto object-contain rounded-lg border border-[#E2E8F0] shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Modal Footer with Caption and WhatsApp Call-To-Action */}
              <div className="p-5 sm:p-6 bg-white border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F172A] font-sans">
                    {selectedProof.caption}
                  </h4>
                  <span className="text-xs text-[#64748B] font-mono-numbers block mt-1">
                    Authentic client result managed and scaled by Performize Marketing Agency
                  </span>
                </div>
                <a
                  href={`https://wa.me/919528074537?text=${encodeURIComponent(`Hi Arman, I saw the proof: "${selectedProof.caption}". Can Performize replicate these metrics for my business?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 whitespace-nowrap self-start sm:self-auto cursor-pointer shadow-md"
                >
                  <span>Replicate These Results</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
