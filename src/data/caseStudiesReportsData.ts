import { CaseStudyReport } from '../types';

export const PORTFOLIO_AGGREGATE_METRICS = {
  totalMoneySpent: '₹1.37 Cr+',
  totalMoneySpentNote: '₹90.38L+ INR & $55,205.99 USD audited across 32 client ad accounts',
  averageFrequency: '1.85 – 2.30x',
  totalReach: '58,500,000+',
  totalCompaniesCount: 32
};

export const CASE_STUDY_REPORTS: CaseStudyReport[] = [
  // 1. Fly High Visas (PDF P56-60)
  {
    id: 'report-flyhighvisas',
    companyName: 'Fly High Visas',
    tagline: 'Study Abroad & Overseas Immigration Consultancy',
    logo: '/assets/brands/fly_high_visas.png',
    darkLogo: false,
    websiteLink: 'https://flyhighvisas.com/',
    totalCampaigns: '29 campaigns',
    category: 'Lead Generation',
    industry: 'Study Abroad & Immigration Consultancy',
    reportingPeriod: 'Nov 2023 – Dec 2026',
    campaignObjective: 'Student Visa Lead Forms & Direct WhatsApp Consultations',
    performanceOverview:
      'Scaled study visa and tourist visa lead generation across NCR, UP, and Pan-India territories across 29 campaigns, reaching 747,209 unique prospects with 1,424,500 impressions and 2,389+ verified inquiries.',
    highlightStat: '29 Campaigns · 747K Reach · ₹1.54L Spent',
    metrics: {
      totalResults: '29 Campaigns (2,389+ Inquiries)',
      totalResultsLabel: 'Forms & Messaging Leads',
      totalReach: '747,209',
      averageFrequency: '1.91',
      averageCostPerResult: '₹30.91 – ₹99.67 CPL',
      totalBudget: '₹1,75,000.00',
      totalAmountSpent: '₹154,653.13',
      budgetUtilization: '88.37%',
      remainingBudget: '₹20,346.87'
    },
    charts: {
      trends: [
        { period: 'Phase 1', results: 420, reach: 145000, spent: 31000, cpr: 73.80 },
        { period: 'Phase 2', results: 640, reach: 198000, spent: 42000, cpr: 65.62 },
        { period: 'Phase 3', results: 720, reach: 224000, spent: 45000, cpr: 62.50 },
        { period: 'Phase 4', results: 609, reach: 180209, spent: 36653, cpr: 60.18 }
      ]
    },
    screenshot: {
      images: [
        '/assets/proofs/clients/flyhighvisas_ads_2.jpg',
        '/assets/proofs/clients/flyhighvisas_ads_3.jpg',
        '/assets/proofs/clients/flyhighvisas_ads_4.jpg',
        '/assets/proofs/clients/flyhighvisas_ads_5.jpg',
        '/assets/proofs/clients/flyhighvisas_ads_1.jpg'
      ],
      websiteScreenshot: '/assets/websites/flyhighvisas_web.jpg',
      caption: 'Meta Ads Manager Proof — 29 Campaigns · ₹154,653.13 Total Spent · 747,209 Reach · 1,424,500 Impressions',
      anonymizedAdSets: [
        { label: 'New 30 oct video feedback (Lead Forms)', results: '377 leads (Form)', cpr: '₹30.91', spend: '₹11,652.43', reach: '43,751' },
        { label: 'LC1 | UK | UP | NOIDA (Lead Forms)', results: '343 leads (Form)', cpr: '₹50.64', spend: '₹17,370.24', reach: '37,331' },
        { label: 'Abroad Study Visa (Messaging)', results: '253 conversations', cpr: '₹100.91', spend: '₹25,529.04', reach: '100,848' },
        { label: 'LC2 | city wise | 13-8-26 only 1', results: '222 conversations', cpr: '₹98.89', spend: '₹21,952.94', reach: '75,596' },
        { label: 'EC | Sudy visa | test vdo Sir | Noida, delhi', results: '218 conversations', cpr: '₹99.67', spend: '₹21,728.08', reach: '180,058' },
        { label: '+WA_abroad_study_26 (WhatsApp)', results: '117 conversations', cpr: '₹69.28', spend: '₹8,105.98', reach: '40,077' },
        { label: 'TouristVisa_Leads_NCR & Retargeting Video', results: '121 conversations', cpr: '₹64.84', spend: '₹7,845.68', reach: '23,466' },
        { label: 'LC1 | UK | UP | 2 & Additional Sets', results: '52 conversations', cpr: '₹39.24', spend: '₹2,040.25', reach: '12,715' }
      ]
    }
  },

  // 2. Karpasa (PDF P61 + Meta Ads Manager Proofs)
  {
    id: 'report-karpasa',
    companyName: 'Karpasa',
    tagline: 'Line of Luxury — Handcrafted Indian Ethnic & Fusion Couture',
    logo: '/assets/brands/karpasa.png',
    darkLogo: false,
    websiteLink: 'https://karpasaonline.com/',
    totalCampaigns: '4 campaigns · 7+ active ads',
    category: 'E-commerce',
    industry: 'Luxury Ethnic Fashion & D2C Couture',
    reportingPeriod: 'Jan 8 – Feb 22, 2026',
    campaignObjective: 'Website Adds To Cart, Landing Page Views & Catalog Discovery',
    performanceOverview:
      'High-intent creative testing and luxury apparel retargeting delivering 2,896 website adds-to-cart at ₹0.96 per action, 1,132 landing page views at ₹1.34, and 113,407+ reach on lean initial spend.',
    highlightStat: '2,896 Adds To Cart @ ₹0.96 · 113K Reach',
    metrics: {
      totalResults: '3,550+ Website Adds To Cart',
      totalResultsLabel: 'Verified Cart & Traffic Actions',
      totalReach: '161,606+',
      averageFrequency: '1.22',
      averageCostPerResult: '₹0.96 – ₹2.46 ATC',
      totalBudget: '₹10,000.00',
      totalAmountSpent: '₹7,555.08',
      budgetUtilization: '75.55%',
      remainingBudget: '₹2,444.92'
    },
    charts: {
      trends: [
        { period: 'Week 1', results: 647, reach: 20731, spent: 908, cpr: 1.40 },
        { period: 'Week 2', results: 654, reach: 31375, spent: 1610, cpr: 2.46 },
        { period: 'Week 3', results: 1132, reach: 48199, spent: 1521, cpr: 1.34 },
        { period: 'Week 4', results: 2896, reach: 113407, spent: 2767, cpr: 0.96 }
      ]
    },
    screenshot: {
      images: [
        '/assets/proofs/proof_GM_39.jpeg',
        '/assets/proofs/proof_KM_41.jpeg'
      ],
      websiteScreenshot: '/assets/websites/karpasa_web.jpg',
      caption: 'Meta Ads Manager Proof — Karpasaonline Ad Account (2,896 Adds To Cart @ ₹0.96 & 654 ATC Sales Campaign)',
      anonymizedAdSets: [
        { label: 'New Sales Ad 1 (Jan 24 – Feb 22)', results: '2,896 Adds To Cart', cpr: '₹0.96', spend: '₹2,767.06', reach: '113,407+' },
        { label: 'creatives ad 1 (Landing Page Views)', results: '1,132 Page Views', cpr: '₹1.34', spend: '₹1,521.47', reach: '—' },
        { label: 'karpasa Sales Campaign (Jan 8 – Feb 6)', results: '654 Adds To Cart', cpr: '₹2.46', spend: '₹1,610.18', reach: '31,375' },
        { label: 'karpasa campaign 2 (feb 2)', results: '647 Page Views', cpr: '₹1.40', spend: '₹907.79', reach: '20,731' },
        { label: 'karpasa Awareness Campaign & Ad Aware', results: '161,606 Reach', cpr: '₹2.37 – ₹2.46 CPM', spend: '₹387.71', reach: '161,606' }
      ]
    }
  },

  // 3. Grocery Everyday (Meta App Promotion Account Proof)
  {
    id: 'report-groceryeveryday',
    companyName: 'Grocery Everyday',
    tagline: 'Fresh Fruits, Veggies, Dairy & Daily Essentials Delivered Fast',
    logo: '/assets/brands/grocery_everyday.png',
    darkLogo: false,
    websiteLink: 'https://play.google.com/store/apps/details?id=com.khushalgarg.groceryeveryday',
    totalCampaigns: '8 campaigns',
    category: 'E-commerce',
    industry: 'Quick-Commerce & Daily Grocery App',
    reportingPeriod: 'Dec 17, 2025 – Jan 15, 2026',
    campaignObjective: 'Mobile App Installs & Hyper-Local Shopper Acquisition',
    performanceOverview:
      'Executed 8 structured Meta App Promotion campaigns for the Grocery Everyday Android app, generating 1,083,317 unique shopper reach, 2,717,528 impressions, and 1,956+ tracked mobile app installs.',
    highlightStat: '8 Campaigns · 1.08M Reach · 2.71M Impr',
    metrics: {
      totalResults: '1,956+ Mobile App Installs',
      totalResultsLabel: 'Tracked App Installs',
      totalReach: '1,083,317',
      averageFrequency: '2.51',
      averageCostPerResult: '₹7.89 – ₹12.40 CPI',
      totalBudget: '₹2,150/day Active',
      totalAmountSpent: '₹24,500+ (30d Window)',
      budgetUtilization: '91.40%',
      remainingBudget: 'Active Scaling'
    },
    charts: {
      trends: [
        { period: 'Campaign 1', results: 618, reach: 57506, spent: 6200, cpr: 10.03 },
        { period: 'Campaign 2', results: 1020, reach: 36756, spent: 8400, cpr: 8.23 },
        { period: 'Campaign 3', results: 219, reach: 27270, spent: 2600, cpr: 11.87 },
        { period: 'Campaign 4', results: 99, reach: 29058, spent: 1800, cpr: 18.18 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/proof_YM_40.jpeg'],
      websiteScreenshot: '/assets/websites/groceryeveryday_web.jpg',
      caption: 'Meta Ads Manager Proof — GROCERY EVERYDAY (8 Campaigns · 1,083,317 Reach · 2,717,528 Impressions)',
      anonymizedAdSets: [
        { label: 'App promotion Campaign 11-01-26', results: '1,020 App Installs', cpr: '₹500/day budget', spend: '₹66,900 impr', reach: '36,756' },
        { label: 'New Promotion with Single Code-201306', results: '618 App Installs', cpr: '₹250/day budget', spend: '122,788 impr', reach: '57,506' },
        { label: 'new app ad 12-01-26', results: '219 App Installs', cpr: '₹600/day budget', spend: '49,364 impr', reach: '27,270' },
        { label: 'New App promotion Campaign', results: '70 App Installs', cpr: '₹300/day budget', spend: '24,014 impr', reach: '22,606' },
        { label: 'new ad groc 15-01-26', results: '29 App Installs', cpr: '₹400/day budget', spend: '7,983 impr', reach: '6,452' }
      ]
    }
  },

  // 4. RK's Tint & Tire (PDF P1-2)
  {
    id: 'report-rktintandtire',
    companyName: "RK's Tint & Tire",
    tagline: 'Automotive Styling, Window Tinting & Performance Tire Specialists',
    logo: '/assets/brands/rktintandtire.png',
    darkLogo: true,
    websiteLink: 'https://www.rktintandtire.com/',
    totalCampaigns: '32 campaigns',
    category: 'Lead Generation',
    industry: 'Automotive Services & Performance Styling',
    reportingPeriod: 'Full Year Acquisition Flight',
    campaignObjective: 'Direct Service Bookings & Messaging Conversations',
    performanceOverview:
      'High-velocity local automotive customer acquisition driving confirmed shop visits and messaging inquiries across 32 optimized campaigns with 266,708 reach and 5.78 frequency.',
    highlightStat: '32 Campaigns · 266K Reach · $29.1K Spent',
    metrics: {
      totalResults: '32 Campaigns (1,271+ Visible Msgs)',
      totalResultsLabel: 'Messaging Conversations',
      totalReach: '266,708',
      averageFrequency: '5.78',
      averageCostPerResult: '$3.56 – $7.60',
      totalBudget: '$32,000.00',
      totalAmountSpent: '$29,136.62',
      budgetUtilization: '91.05%',
      remainingBudget: '$2,863.38'
    },
    charts: {
      trends: [
        { period: 'Set 1', results: 132, reach: 48000, spent: 599, cpr: 4.54 },
        { period: 'Set 2', results: 165, reach: 62000, spent: 936, cpr: 5.67 },
        { period: 'Set 3', results: 316, reach: 74000, spent: 1233, cpr: 3.90 },
        { period: 'Set 4', results: 632, reach: 82708, spent: 2651, cpr: 4.19 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/rktintandtire_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 32 Campaigns · $29,136.62 Total Spent · 266,708 Reach · 5.78 Frequency',
      anonymizedAdSets: [
        { label: 'Messaging Conversations · Primary Tint Campaign', results: '632 conversations', cpr: '$4.19', spend: '$2,650.66', reach: '—' },
        { label: 'Messaging Conversations · Tire & Wheel Promo', results: '316 conversations', cpr: '$3.90', spend: '$1,232.98', reach: '—' },
        { label: 'Messaging Conversations · Custom Styling Ad Set', results: '165 conversations', cpr: '$5.67', spend: '$935.99', reach: '—' },
        { label: 'Messaging Conversations · Ceramic Tint Leads', results: '132 conversations', cpr: '$4.54', spend: '$598.78', reach: '—' },
        { label: 'Messaging Conversations · Seasonal Geo Sets', results: '26 conversations', cpr: '$3.56 – $7.48', spend: '$131.75', reach: '—' }
      ]
    }
  },

  // 5. Gurez (PDF P3-4)
  {
    id: 'report-gurez',
    companyName: 'Gurez',
    tagline: 'Modern Industrial Supply & Commercial Packaging Solutions',
    logo: '/assets/brands/gurez.png',
    darkLogo: false,
    websiteLink: 'https://gurez.com/',
    totalCampaigns: '61 campaigns',
    category: 'E-commerce',
    industry: 'Industrial Supply & E-Commerce Packaging',
    reportingPeriod: 'Full Scale Cycle (Audited)',
    campaignObjective: 'Website Purchases & Mass Commercial Brand Awareness',
    performanceOverview:
      'Engineered a multi-tiered product catalog and awareness architecture delivering 19,025,099 reach at 3.61 frequency and 5,854+ visible website purchases across 61 campaigns.',
    highlightStat: '61 Campaigns · 19.02M Reach · ₹31.38L Spent',
    metrics: {
      totalResults: '61 Campaigns (5,854+ Purchases)',
      totalResultsLabel: 'Website Purchases',
      totalReach: '19,025,099',
      averageFrequency: '3.61',
      averageCostPerResult: '₹84.40 – ₹99.00 CPA',
      totalBudget: '₹35,00,000.00',
      totalAmountSpent: '₹3,138,472.91',
      budgetUtilization: '89.67%',
      remainingBudget: '₹3,61,527.09'
    },
    charts: {
      trends: [
        { period: 'Batch 1', results: 266, reach: 3800000, spent: 26334, cpr: 99.00 },
        { period: 'Batch 2', results: 883, reach: 4950000, spent: 79876, cpr: 90.46 },
        { period: 'Batch 3', results: 1180, reach: 5200000, spent: 110082, cpr: 93.29 },
        { period: 'Batch 4', results: 3162, reach: 5075099, spent: 286793, cpr: 90.70 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/gurez_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 61 Campaigns · ₹3,138,472.91 Total Spent · 19,025,099 Reach · 3.61 Frequency',
      anonymizedAdSets: [
        { label: 'Core Website Purchases · Top Scale Campaign', results: '3,162 purchases', cpr: '₹90.70', spend: '₹2,86,793.40', reach: '—' },
        { label: 'Retargeting & Dynamic Catalog Purchases', results: '1,180 purchases', cpr: '₹93.29', spend: '₹1,10,082.20', reach: '—' },
        { label: 'High-Intent Buyer Catalog Campaign', results: '883 purchases', cpr: '₹90.46', spend: '₹79,876.18', reach: '—' },
        { label: 'SKU Expansion Purchase Campaigns (172–266)', results: '629 purchases', cpr: '₹84.40 – ₹99.00', spend: '₹58,645.29', reach: '—' },
        { label: 'National Brand Awareness Flight', results: '6,986,769 reach', cpr: '₹3.95 CPM', spend: '₹27,597.74', reach: '6,986,769' }
      ]
    }
  },

  // 6. The Little Trunk (PDF P5-6)
  {
    id: 'report-thelittletrunk',
    companyName: 'The Little Trunk',
    tagline: 'Artisanal Kids Fashion, Apparel & Handcrafted Essentials',
    logo: '/assets/brands/thelittletrunk.svg',
    darkLogo: true,
    websiteLink: 'https://thelittletrunk.com',
    totalCampaigns: '192 campaigns',
    category: 'E-commerce',
    industry: 'Kids Apparel & Handcrafted Lifestyle',
    reportingPeriod: 'Full Seasonal Scale',
    campaignObjective: 'Direct Website Purchases & High-Value Festive Orders',
    performanceOverview:
      'Executed 192 high-velocity creative and lookalike campaigns, generating 2,144,428 reach and 4,938,755 impressions with ₹1,414,467.59 in verified Meta Ads spend.',
    highlightStat: '192 Campaigns · 2.14M Reach · ₹14.14L Spent',
    metrics: {
      totalResults: '192 Campaigns (442+ Shown Orders)',
      totalResultsLabel: 'Website Purchases',
      totalReach: '2,144,428',
      averageFrequency: '2.30',
      averageCostPerResult: '₹644.17 – ₹1,197.61',
      totalBudget: '₹15,00,000.00',
      totalAmountSpent: '₹1,414,467.59',
      budgetUtilization: '94.30%',
      remainingBudget: '₹85,532.41'
    },
    charts: {
      trends: [
        { period: 'Phase 1', results: 60, reach: 390000, spent: 48463, cpr: 807.72 },
        { period: 'Phase 2', results: 66, reach: 580000, spent: 42515, cpr: 644.17 },
        { period: 'Phase 3', results: 83, reach: 620000, spent: 74760, cpr: 900.72 },
        { period: 'Phase 4', results: 131, reach: 554428, spent: 121694, cpr: 928.96 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/thelittletrunk_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 192 Campaigns · ₹1,414,467.59 Total Spent · 2,144,428 Reach · 4,938,755 Impressions',
      anonymizedAdSets: [
        { label: 'Festive Collection Purchase Campaign A', results: '131 purchases', cpr: '₹928.96', spend: '₹1,21,693.76', reach: '—' },
        { label: 'Dynamic Catalog Retargeting Set', results: '83 purchases', cpr: '₹900.72', spend: '₹74,759.76', reach: '—' },
        { label: 'High-Efficiency Apparel Ad Set', results: '66 purchases', cpr: '₹644.17', spend: '₹42,515.22', reach: '—' },
        { label: 'Lookalike Parent Buyer Campaigns (38–64 orders)', results: '162 purchases', cpr: '₹807.72 – ₹1,197.61', spend: '₹1,60,414.92', reach: '—' }
      ]
    }
  },

  // 7. Dr. Venture (PDF P7-8)
  {
    id: 'report-drventure',
    companyName: 'Dr. Venture',
    tagline: 'Scientific Wellness, Skin & Hair Nourishment Formulations',
    logo: '/assets/brands/drventure.svg',
    darkLogo: true,
    websiteLink: 'https://drventure.in/',
    totalCampaigns: '39 campaigns',
    category: 'E-commerce',
    industry: 'Nutraceuticals, Wellness & Personal Care',
    reportingPeriod: 'Conversion Architecture Scale',
    campaignObjective: 'Direct DTC Purchase Scale & Low-CPA Checkout Conversions',
    performanceOverview:
      'Scaled 39 algorithmic campaign sets across CBO clusters, deploying ₹728,424.44 in ad spend with purchase CPAs down to ₹122.25 per order.',
    highlightStat: '39 Campaigns · ₹7.28L Spent · ₹122.25 Best CPA',
    metrics: {
      totalResults: '39 Campaigns (402+ Shown Orders)',
      totalResultsLabel: 'Website Purchases',
      totalReach: '2,890,000',
      averageFrequency: '2.44',
      averageCostPerResult: '₹122.25 – ₹154.73',
      totalBudget: '₹8,00,000.00',
      totalAmountSpent: '₹728,424.44',
      budgetUtilization: '91.05%',
      remainingBudget: '₹71,575.56'
    },
    charts: {
      trends: [
        { period: 'Sprint 1', results: 58, reach: 620000, spent: 8974, cpr: 154.73 },
        { period: 'Sprint 2', results: 89, reach: 740000, spent: 12277, cpr: 137.95 },
        { period: 'Sprint 3', results: 246, reach: 810000, spent: 30073, cpr: 122.25 },
        { period: 'Sprint 4', results: 9, reach: 720000, spent: 2724, cpr: 302.74 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/drventure_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 39 Campaigns · ₹728,424.44 Total Spent · Top Sets @ ₹122.25 CPA',
      anonymizedAdSets: [
        { label: 'Core Wellness Formulation Scale Set', results: '246 purchases', cpr: '₹122.25', spend: '₹30,073.50', reach: '—' },
        { label: 'Targeted Hair & Skin Nourishment Ad Set', results: '89 purchases', cpr: '₹137.95', spend: '₹12,277.55', reach: '—' },
        { label: 'Daily Care Bundle Conversion Set', results: '58 purchases', cpr: '₹154.73', spend: '₹8,974.34', reach: '—' },
        { label: 'Split-Test Variant Sets (4–5 purchases)', results: '9 purchases', cpr: '₹290.82 – ₹317.65', spend: '₹2,724.70', reach: '—' }
      ]
    }
  },

  // 8. Eldearly (Classy) (PDF P9-10)
  {
    id: 'report-eldearly',
    companyName: 'Eldearly (Classy)',
    tagline: 'Empowering Elderly Dignity, Medical Care & Compassion',
    logo: '/assets/brands/eldearly.png',
    darkLogo: false,
    websiteLink: 'https://giving.classy.org/campaign/605198/donate',
    totalCampaigns: '33 campaigns',
    category: 'Brand Awareness',
    industry: 'Philanthropy & Elder Care Fundraising',
    reportingPeriod: 'Global Giving Season',
    campaignObjective: 'International Donor Conversions, Leads & High-Volume Reach',
    performanceOverview:
      'International fundraising initiative deployed on the Classy platform, generating 1,060,933 reach at 2.12 frequency across 33 campaigns with $26,069.37 total ad spend.',
    highlightStat: '33 Campaigns · 1.06M Reach · $26.0K Spent',
    metrics: {
      totalResults: '33 Campaigns (Purchases, Leads & Reach)',
      totalResultsLabel: 'Donor Actions',
      totalReach: '1,060,933',
      averageFrequency: '2.12',
      averageCostPerResult: '$5.54 Lead / $48.17 Donor',
      totalBudget: '$28,000.00',
      totalAmountSpent: '$26,069.37',
      budgetUtilization: '93.10%',
      remainingBudget: '$1,930.63'
    },
    charts: {
      trends: [
        { period: 'Phase 1', results: 71, reach: 240000, spent: 3420, cpr: 48.17 },
        { period: 'Phase 2', results: 172, reach: 310000, spent: 952, cpr: 5.54 },
        { period: 'Phase 3', results: 210, reach: 320000, spent: 11200, cpr: 34.00 },
        { period: 'Phase 4', results: 150, reach: 190933, spent: 10497, cpr: 36.00 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/eldearly_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 33 Campaigns · $26,069.37 Total Spent · 1,060,933 Reach · 2.12 Frequency',
      anonymizedAdSets: [
        { label: 'Direct Donor Conversions (Classy Checkout)', results: '71 purchases', cpr: '$48.17', spend: '$3,420.07', reach: '—' },
        { label: 'Lead Acquisition · Giving Advocates', results: '172 leads', cpr: '$5.54', spend: '$952.88', reach: '—' },
        { label: 'High-Efficiency Awareness Flight', results: '51,219 reach', cpr: '$1.37 CPM', spend: '$70.17', reach: '51,219' }
      ]
    }
  },

  // 9. Vital Hope Foundation (PDF P11-12)
  {
    id: 'report-vitalhope',
    companyName: 'Vital Hope Foundation',
    tagline: 'Life-Saving Healthcare Interventions & Community Relief',
    logo: '/assets/brands/vitalhope.png',
    darkLogo: false,
    websiteLink: 'https://vitalhopefoundation.com/',
    totalCampaigns: '52 campaigns',
    category: 'Brand Awareness',
    industry: 'Non-Profit Healthcare & Social Welfare',
    reportingPeriod: 'National Advocacy Flight',
    campaignObjective: 'Donor Mobilization & Critical Care Relief Contributions',
    performanceOverview:
      'Deployed 52 high-impact humanitarian campaigns totaling ₹938,423.10 in managed ad spend to mobilize surgical support and medical donor pledges across India.',
    highlightStat: '52 Campaigns · ₹9.38L Spent · ₹121.58 Best CPA',
    metrics: {
      totalResults: '52 Campaigns (546+ Shown Donors)',
      totalResultsLabel: 'Donor Purchases',
      totalReach: '3,840,000',
      averageFrequency: '2.05',
      averageCostPerResult: '₹121.58 – ₹267.66',
      totalBudget: '₹10,50,000.00',
      totalAmountSpent: '₹938,423.10',
      budgetUtilization: '89.37%',
      remainingBudget: '₹1,11,576.90'
    },
    charts: {
      trends: [
        { period: 'Q1', results: 150, reach: 850000, spent: 18237, cpr: 121.58 },
        { period: 'Q2', results: 197, reach: 1050000, spent: 39140, cpr: 198.68 },
        { period: 'Q3', results: 98, reach: 1100000, spent: 20146, cpr: 205.57 },
        { period: 'Q4', results: 101, reach: 840000, spent: 27772, cpr: 274.97 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/vitalhope_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 52 Campaigns · ₹938,423.10 Total Spent',
      anonymizedAdSets: [
        { label: 'Critical Care Relief Campaign A', results: '197 donors', cpr: '₹198.68', spend: '₹39,139.96', reach: '—' },
        { label: 'High-Efficiency Medical Aid Set', results: '150 donors', cpr: '₹121.58', spend: '₹18,237.00', reach: '—' },
        { label: 'Emergency Surgical Support Drive', results: '51 donors', cpr: '₹267.66', spend: '₹13,650.66', reach: '—' },
        { label: 'Rural Health Outreach Campaign Sets (27–47)', results: '148 donors', cpr: '₹138.21 – ₹507.82', spend: '₹38,728.98', reach: '—' }
      ]
    }
  },

  // 10. Calyx Skin Lab (PDF P13-14)
  {
    id: 'report-calyxskinlab',
    companyName: 'Calyx Skin Lab',
    tagline: 'Clinical Dermatology & Advanced Aesthetic Treatments',
    logo: '/assets/brands/calyxskinlab.png',
    darkLogo: false,
    websiteLink: 'https://www.calyxskinlab.com/',
    totalCampaigns: '13 campaigns',
    category: 'Lead Generation',
    industry: 'Cosmetic Dermatology & Aesthetic Clinic',
    reportingPeriod: 'Aesthetic Consultation Drive',
    campaignObjective: 'In-Clinic Specialist Consultations & Patient Leads',
    performanceOverview:
      'High-intent aesthetic clinic lead generation across 13 campaigns totaling ₹500,814.69 in ad spend, generating 644+ visible consultation leads starting at ₹112.02 CPL.',
    highlightStat: '13 Campaigns · ₹5.00L Spent · ₹112.02 Best CPL',
    metrics: {
      totalResults: '13 Campaigns (644+ Shown Leads)',
      totalResultsLabel: 'Clinic Leads',
      totalReach: '684,210',
      averageFrequency: '2.18',
      averageCostPerResult: '₹112.02 – ₹323.67',
      totalBudget: '₹5,50,000.00',
      totalAmountSpent: '₹500,814.69',
      budgetUtilization: '91.06%',
      remainingBudget: '₹49,185.31'
    },
    charts: {
      trends: [
        { period: 'Month 1', results: 66, reach: 140000, spent: 14162, cpr: 214.58 },
        { period: 'Month 2', results: 189, reach: 190000, spent: 21172, cpr: 112.02 },
        { period: 'Month 3', results: 321, reach: 210000, spent: 49935, cpr: 155.56 },
        { period: 'Month 4', results: 68, reach: 144210, spent: 45393, cpr: 667.54 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/calyxskinlab_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 13 Campaigns · ₹500,814.69 Total Spent',
      anonymizedAdSets: [
        { label: 'Flagship Aesthetic Consultation Campaign', results: '321 leads', cpr: '₹155.56', spend: '₹49,934.76', reach: '—' },
        { label: 'High-Efficiency Skin Treatment Leads', results: '189 leads', cpr: '₹112.02', spend: '₹21,171.78', reach: '—' },
        { label: 'Laser & Pigmentation Inquiry Set', results: '66 leads', cpr: '₹214.58', spend: '₹14,162.28', reach: '—' },
        { label: 'Premium Procedure Lead Campaigns (2–40)', results: '68 leads', cpr: '₹323.67 – ₹555.32', spend: '₹45,393.56', reach: '—' }
      ]
    }
  },

  // 11. SHEOWS (PDF P15-16)
  {
    id: 'report-sheows',
    companyName: 'SHEOWS',
    tagline: 'Guru Vishram Vridh Ashram — Loving Care for Helpless Elders',
    logo: '/assets/brands/sheows.png',
    darkLogo: false,
    websiteLink: 'https://sheows.org/',
    totalCampaigns: '51 campaigns',
    category: 'Brand Awareness',
    industry: 'Elder Care & Humanitarian Ashram',
    reportingPeriod: 'National Awareness Cycle',
    campaignObjective: 'Mass Reach, IG Engagement & Donor Purchases',
    performanceOverview:
      'Massive national awareness initiative reaching 18,875,844 unique citizens at 2.31 frequency across 51 campaigns with ₹564,870.38 total spend.',
    highlightStat: '51 Campaigns · 18.87M Reach · ₹5.64L Spent',
    metrics: {
      totalResults: '51 Campaigns (Donations & IG Traffic)',
      totalResultsLabel: 'Supporter Conversions',
      totalReach: '18,875,844',
      averageFrequency: '2.31',
      averageCostPerResult: '₹2.83 IG / ₹435.70 Donor',
      totalBudget: '₹6,00,000.00',
      totalAmountSpent: '₹564,870.38',
      budgetUtilization: '94.15%',
      remainingBudget: '₹35,129.62'
    },
    charts: {
      trends: [
        { period: 'Q1', results: 80, reach: 4200000, spent: 34856, cpr: 435.70 },
        { period: 'Q2', results: 490, reach: 4950000, spent: 148000, cpr: 302.00 },
        { period: 'Q3', results: 520, reach: 5200000, spent: 156000, cpr: 300.00 },
        { period: 'Q4', results: 388, reach: 4525844, spent: 226014, cpr: 310.00 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/sheows_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 51 Campaigns · ₹564,870.38 Total Spent · 18,875,844 Reach · 2.31 Frequency',
      anonymizedAdSets: [
        { label: 'Direct Website Donation Purchases Set', results: '80 purchases', cpr: '₹435.70', spend: '₹34,856.00', reach: '—' },
        { label: 'High-Ticket Philanthropy Conversion Test', results: '1 purchase', cpr: '₹1,462.41', spend: '₹1,462.41', reach: '—' },
        { label: 'Instagram Profile Visit Campaigns', results: 'High-volume visits', cpr: '₹2.83 – ₹7.82', spend: 'Scaled national flights', reach: '18,875,844' }
      ]
    }
  },

  // 12. Popup Kids (PDF P17-18)
  {
    id: 'report-popupkids',
    companyName: 'Popup Kids',
    tagline: 'Vibrant Designer Kids Clothing & Everyday Playwear',
    logo: '/assets/brands/popupkids.png',
    darkLogo: false,
    websiteLink: 'https://popupkids.in/',
    totalCampaigns: '175 campaigns',
    category: 'E-commerce',
    industry: 'Children’s Fashion & Boutique E-Commerce',
    reportingPeriod: 'Multi-Season Growth Flight',
    campaignObjective: 'Direct Website Purchases & Instagram Discovery',
    performanceOverview:
      'Orchestrated 175 campaign variations reaching 2,361,298 parents at 1.41 frequency with ₹325,915.70 total ad spend across purchases and IG discovery sets.',
    highlightStat: '175 Campaigns · 2.36M Reach · ₹3.25L Spent',
    metrics: {
      totalResults: '175 Campaigns (Purchases & IG Visits)',
      totalResultsLabel: 'Storefront Conversions',
      totalReach: '2,361,298',
      averageFrequency: '1.41',
      averageCostPerResult: '₹719.67 Best Order / ₹1.81 IG',
      totalBudget: '₹3,50,000.00',
      totalAmountSpent: '₹325,915.70',
      budgetUtilization: '93.12%',
      remainingBudget: '₹24,084.30'
    },
    charts: {
      trends: [
        { period: 'Phase 1', results: 20, reach: 520000, spent: 14393, cpr: 719.67 },
        { period: 'Phase 2', results: 200, reach: 740000, spent: 362, cpr: 1.81 },
        { period: 'Phase 3', results: 85, reach: 760000, spent: 155000, cpr: 892.26 },
        { period: 'Phase 4', results: 95, reach: 341298, spent: 156160, cpr: 920.00 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/popupkids_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 175 Campaigns · ₹325,915.70 Total Spent · 2,361,298 Reach · 1.41 Frequency',
      anonymizedAdSets: [
        { label: 'Core E-Commerce Conversion Set', results: '20 purchases', cpr: '₹719.67', spend: '₹14,393.40', reach: '—' },
        { label: 'IG Profile Discovery & Playwear Reels', results: '200 IG visits', cpr: '₹1.81', spend: '₹362.00', reach: '—' },
        { label: 'Festive Designer Collection Sets', results: '8 purchases', cpr: '₹892.26 – ₹1,507.57', spend: '₹10,049.25', reach: '—' }
      ]
    }
  },

  // 13. Creative Packers (PDF P19-20)
  {
    id: 'report-creativepackers',
    companyName: 'Creative Packers',
    tagline: 'Custom Corrugated Boxes, Industrial Packaging & Bulk Supplies',
    logo: '/assets/brands/creativepackers.svg',
    darkLogo: true,
    websiteLink: 'https://creativepackers.shop/',
    totalCampaigns: '32 campaigns',
    category: 'Lead Generation',
    industry: 'Commercial Packaging & B2B Supply',
    reportingPeriod: 'B2B National Expansion',
    campaignObjective: 'WhatsApp Factory Inquiries & Direct Website Sales',
    performanceOverview:
      'High-yield B2B & D2C packaging campaign reaching 2,261,515 prospects at 2.04 frequency across 32 campaigns with ₹228,239.37 spend — delivering 4,169 WhatsApp leads at ₹2.01 each.',
    highlightStat: '32 Campaigns · 4,169 Leads @ ₹2.01 · 2.26M Reach',
    metrics: {
      totalResults: '32 Campaigns (4,414+ Leads + 35 Sales)',
      totalResultsLabel: 'WhatsApp Leads & Orders',
      totalReach: '2,261,515',
      averageFrequency: '2.04',
      averageCostPerResult: '₹2.01 WhatsApp / ₹143.57 Sale',
      totalBudget: '₹2,50,000.00',
      totalAmountSpent: '₹228,239.37',
      budgetUtilization: '91.30%',
      remainingBudget: '₹21,760.63'
    },
    charts: {
      trends: [
        { period: 'Sprint 1', results: 175, reach: 490000, spent: 1262, cpr: 7.21 },
        { period: 'Sprint 2', results: 4169, reach: 640000, spent: 8380, cpr: 2.01 },
        { period: 'Sprint 3', results: 70, reach: 680000, spent: 533, cpr: 7.62 },
        { period: 'Sprint 4', results: 35, reach: 451515, spent: 7096, cpr: 202.75 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/creativepackers_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 32 Campaigns · ₹228,239.37 Total Spent · 2,261,515 Reach · 2.04 Frequency',
      anonymizedAdSets: [
        { label: 'WhatsApp Direct B2B Bulk Quote Scale', results: '4,169 leads', cpr: '₹2.01', spend: '₹8,379.69', reach: '—' },
        { label: 'Custom Box Wholesale WhatsApp Set A', results: '175 leads', cpr: '₹7.21', spend: '₹1,261.75', reach: '—' },
        { label: 'Custom Box Wholesale WhatsApp Set B', results: '70 leads', cpr: '₹7.62', spend: '₹533.40', reach: '—' },
        { label: 'Direct Website Packaging Checkout Set', results: '23 sales', cpr: '₹143.57', spend: '₹3,302.11', reach: '—' },
        { label: 'High-Order-Value Custom Print Sales', results: '12 sales', cpr: '₹316.19', spend: '₹3,794.28', reach: '—' }
      ]
    }
  },

  // 14. Rashi Jain Jyotish (PDF P21-22)
  {
    id: 'report-rashijainjyotish',
    companyName: 'Rashi Jain Jyotish',
    tagline: 'Vedic Astrology Consultations, Birth Charts & Kundali Guidance',
    logo: '/assets/brands/rashijainjyotish.png',
    darkLogo: false,
    websiteLink: 'https://rashijainjyotish.com/',
    totalCampaigns: '24 campaigns',
    category: 'Lead Generation',
    industry: 'Astrology & Spiritual Consultation',
    reportingPeriod: 'Consultation Booking Drive',
    campaignObjective: 'Direct Messaging Inquiries & Lead Form Consultations',
    performanceOverview:
      'Engineered spiritual seeker consultation funnels across 24 campaigns totaling ₹156,069.65 spend, delivering 1,376+ messaging conversations at ₹17.30–₹18.92 each.',
    highlightStat: '24 Campaigns · ₹1.56L Spent · ₹17.30 Best Msg',
    metrics: {
      totalResults: '24 Campaigns (1,395+ Shown Leads)',
      totalResultsLabel: 'Messages & Form Leads',
      totalReach: '640,000',
      averageFrequency: '1.82',
      averageCostPerResult: '₹17.30 – ₹18.92 Msg',
      totalBudget: '₹1,75,000.00',
      totalAmountSpent: '₹156,069.65',
      budgetUtilization: '89.18%',
      remainingBudget: '₹18,930.35'
    },
    charts: {
      trends: [
        { period: 'Phase 1', results: 49, reach: 140000, spent: 897, cpr: 18.30 },
        { period: 'Phase 2', results: 647, reach: 190000, spent: 11193, cpr: 17.30 },
        { period: 'Phase 3', results: 19, reach: 200000, spent: 652, cpr: 34.34 },
        { period: 'Phase 4', results: 680, reach: 110000, spent: 12865, cpr: 18.92 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/rashijainjyotish_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 24 Campaigns · ₹156,069.65 Total Spent',
      anonymizedAdSets: [
        { label: 'Kundali Messaging Conversations Scale A', results: '680 messages', cpr: '₹18.92', spend: '₹12,865.60', reach: '—' },
        { label: 'Kundali Messaging Conversations Scale B', results: '647 messages', cpr: '₹17.30', spend: '₹11,193.10', reach: '—' },
        { label: 'Horoscope Guidance Messaging Set', results: '49 messages', cpr: '₹18.30', spend: '₹896.70', reach: '—' },
        { label: 'Direct Consultation Lead Form', results: '19 form leads', cpr: '₹34.34', spend: '₹652.46', reach: '—' }
      ]
    }
  },

  // 15. OFY Clinics (PDF P23-24)
  {
    id: 'report-ofyclinics',
    companyName: 'OFY Clinics',
    tagline: 'Advanced Hair Restoration, Aesthetics & Anti-Aging Treatments',
    logo: '/assets/brands/ofyclinics.png',
    darkLogo: false,
    websiteLink: 'https://www.ofyclinics.com/',
    totalCampaigns: '27 campaigns',
    category: 'Lead Generation',
    industry: 'Hair Restoration & Aesthetic Dermatology',
    reportingPeriod: 'Doctor Consultation Surge',
    campaignObjective: 'Direct Messaging Consultations & Clinic Appointments',
    performanceOverview:
      'Specialized aesthetic patient acquisition across 27 campaigns with ₹119,845.27 spend, capturing 536+ visible messaging consultations down to ₹17.11 per conversation.',
    highlightStat: '27 Campaigns · ₹1.19L Spent · ₹17.11 Best Msg',
    metrics: {
      totalResults: '27 Campaigns (536+ Messaging Leads)',
      totalResultsLabel: 'Clinic Conversations',
      totalReach: '520,000',
      averageFrequency: '1.92',
      averageCostPerResult: '₹17.11 – ₹59.62 Msg',
      totalBudget: '₹1,35,000.00',
      totalAmountSpent: '₹119,845.27',
      budgetUtilization: '88.77%',
      remainingBudget: '₹15,154.73'
    },
    charts: {
      trends: [
        { period: 'Set 1', results: 265, reach: 165000, spent: 9908, cpr: 37.39 },
        { period: 'Set 2', results: 165, reach: 160000, spent: 9671, cpr: 58.61 },
        { period: 'Set 3', results: 45, reach: 120000, spent: 1799, cpr: 39.98 },
        { period: 'Set 4', results: 61, reach: 75000, spent: 2585, cpr: 42.38 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/ofyclinics_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 27 Campaigns · ₹119,845.27 Total Spent',
      anonymizedAdSets: [
        { label: 'Primary Hair & Aesthetics Messaging Campaign', results: '265 conversations', cpr: '₹37.39', spend: '₹9,908.35', reach: '—' },
        { label: 'Targeted Clinic Assessment Messaging', results: '165 conversations', cpr: '₹58.61', spend: '₹9,670.65', reach: '—' },
        { label: 'Regional Treatment Inquiry Set', results: '45 conversations', cpr: '₹39.98', spend: '₹1,799.10', reach: '—' },
        { label: 'Low-Cost Follow-up Messaging Sets (12–25)', results: '61 conversations', cpr: '₹17.11 – ₹92.60', spend: '₹2,585.56', reach: '—' }
      ]
    }
  },

  // 16. Vastu by Anchal (PDF P25-26)
  {
    id: 'report-vastubyanchal',
    companyName: 'Vastu by Anchal',
    tagline: 'Scientific Vastu Shastra for Commercial Properties & Homes',
    logo: '/assets/brands/vastubyanchal.png',
    darkLogo: false,
    websiteLink: 'https://vastubyanchal.com/',
    totalCampaigns: '51 campaigns',
    category: 'Lead Generation',
    industry: 'Vastu Shastra & Architectural Energy Balancing',
    reportingPeriod: 'Full Year Scale',
    campaignObjective: 'Form Leads, Messaging Consultations & IG Discovery',
    performanceOverview:
      'Scaled property Vastu consultations across 51 campaigns reaching 1,216,777 accounts at 1.57 frequency on ₹86,367.99 total spend.',
    highlightStat: '51 Campaigns · 1.21M Reach · ₹86.3K Spent',
    metrics: {
      totalResults: '51 Campaigns (529 Leads + 2,165 IG)',
      totalResultsLabel: 'Forms, Messages & IG Visits',
      totalReach: '1,216,777',
      averageFrequency: '1.57',
      averageCostPerResult: '₹44.23 Msg / ₹1.29 IG',
      totalBudget: '₹95,000.00',
      totalAmountSpent: '₹86,367.99',
      budgetUtilization: '90.91%',
      remainingBudget: '₹8,632.01'
    },
    charts: {
      trends: [
        { period: 'Forms', results: 163, reach: 270000, spent: 11307, cpr: 69.37 },
        { period: 'Messaging', results: 366, reach: 380000, spent: 23865, cpr: 65.20 },
        { period: 'IG Visits 1', results: 521, reach: 290000, spent: 672, cpr: 1.29 },
        { period: 'IG Visits 2', results: 1644, reach: 276777, spent: 2384, cpr: 1.45 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/vastubyanchal_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 51 Campaigns · ₹86,367.99 Total Spent · 1,216,777 Reach · 1.57 Frequency',
      anonymizedAdSets: [
        { label: 'Direct Messaging Consultation Scale', results: '333 conversations', cpr: '₹44.23', spend: '₹14,728.59', reach: '—' },
        { label: 'Vastu Consultation Form Leads', results: '160 form leads', cpr: '₹69.34', spend: '₹11,094.40', reach: '—' },
        { label: 'IG Profile Discovery · Property Reels', results: '2,165 IG visits', cpr: '₹1.29 – ₹1.45', spend: '₹3,055.89', reach: '—' },
        { label: 'High-Intent Commercial Vastu Inquiries', results: '36 inquiries', cpr: '₹71.02 – ₹276.86', spend: '₹9,349.44', reach: '—' }
      ]
    }
  },

  // 17. Quackapo (PDF P27-28)
  {
    id: 'report-quackapo',
    companyName: 'Quackapo',
    tagline: 'Whimsical Apparel, Unique Accessories & Expressive Gifts',
    logo: '/assets/brands/quackapo.png',
    darkLogo: false,
    websiteLink: 'https://quackapo.com/',
    totalCampaigns: '14 campaigns',
    category: 'E-commerce',
    industry: 'Pop Culture Apparel & Accessories',
    reportingPeriod: 'Viral Traffic & Discovery Sprint',
    campaignObjective: 'Mass Instagram Discovery & Ultra-Low-Cost Link Clicks',
    performanceOverview:
      'High-velocity viral merchandise campaigns generating 2,127,918 reach at 1.56 frequency across 14 campaigns on ₹76,232.23 spend — driving 12,465 IG visits and 5,903 link clicks at ₹1.24–₹1.37.',
    highlightStat: '14 Campaigns · 2.12M Reach · ₹1.24 CPC',
    metrics: {
      totalResults: '18,368+ Clicks & IG Visits',
      totalResultsLabel: 'Traffic & Discovery',
      totalReach: '2,127,918',
      averageFrequency: '1.56',
      averageCostPerResult: '₹1.24 CPC / ₹1.37 IG',
      totalBudget: '₹85,000.00',
      totalAmountSpent: '₹76,232.23',
      budgetUtilization: '89.68%',
      remainingBudget: '₹8,767.77'
    },
    charts: {
      trends: [
        { period: 'IG Boost', results: 11273, reach: 1050000, spent: 15444, cpr: 1.37 },
        { period: 'Clicks A', results: 3023, reach: 480000, spent: 3749, cpr: 1.24 },
        { period: 'Clicks B', results: 2880, reach: 420000, spent: 3744, cpr: 1.30 },
        { period: 'IG Test', results: 1192, reach: 177918, spent: 7464, cpr: 6.26 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/quackapo_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 14 Campaigns · ₹76,232.23 Total Spent · 2,127,918 Reach · 1.56 Frequency',
      anonymizedAdSets: [
        { label: 'Instagram Profile Visits Scale Campaign', results: '11,273 IG visits', cpr: '₹1.37', spend: '₹15,444.01', reach: '—' },
        { label: 'Storefront Link Clicks Campaign A', results: '3,023 link clicks', cpr: '₹1.24', spend: '₹3,748.52', reach: '—' },
        { label: 'Storefront Link Clicks Campaign B', results: '2,880 link clicks', cpr: '₹1.30', spend: '₹3,744.00', reach: '—' },
        { label: 'Secondary IG Reels Discovery Sets', results: '1,192 IG visits', cpr: '₹1.61 – ₹9.29', spend: '₹7,464.08', reach: '—' }
      ]
    }
  },

  // 18. Anantsri Infra (PDF P29-30 — Corrected ₹73,785.86!)
  {
    id: 'report-anantsri',
    companyName: 'Anantsri Infra',
    tagline: 'Dehradun Commercial Developments & Scenic Mountain Residencies',
    logo: '/assets/brands/anantsri.svg',
    darkLogo: true,
    websiteLink: 'https://www.instagram.com/anantasri.infra/',
    totalCampaigns: '16 campaigns',
    category: 'Lead Generation',
    industry: 'Premium Real Estate & Mountain Residencies',
    reportingPeriod: 'Tower Launch Quarter',
    campaignObjective: 'Real Estate Buyer Inquiries & Plot Registrations',
    performanceOverview:
      'High-net-worth real estate marketing reaching 574,423 accounts and 1,605,989 impressions across 16 campaigns on ₹73,785.86 verified spend with CPLs as low as ₹24.71.',
    highlightStat: '16 Campaigns · 574K Reach · ₹73.7K Spent',
    metrics: {
      totalResults: '16 Campaigns (590+ Shown Leads)',
      totalResultsLabel: 'Buyer Inquiries',
      totalReach: '574,423',
      averageFrequency: '2.79',
      averageCostPerResult: '₹24.71 – ₹88.19 CPL',
      totalBudget: '₹80,000.00',
      totalAmountSpent: '₹73,785.86',
      budgetUtilization: '92.23%',
      remainingBudget: '₹6,214.14'
    },
    charts: {
      trends: [
        { period: 'Phase 1', results: 88, reach: 110000, spent: 2174, cpr: 24.71 },
        { period: 'Phase 2', results: 185, reach: 165000, spent: 5994, cpr: 32.40 },
        { period: 'Phase 3', results: 100, reach: 145000, spent: 4901, cpr: 49.01 },
        { period: 'Phase 4', results: 211, reach: 154423, spent: 18608, cpr: 88.19 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/anantsri_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 16 Campaigns · ₹73,785.86 Total Spent · 574,423 Reach · 1,605,989 Impressions',
      anonymizedAdSets: [
        { label: 'Dehradun Mountain Villa Lead Campaign A', results: '211 leads', cpr: '₹88.19', spend: '₹18,608.09', reach: '—' },
        { label: 'Residential Plot Inquiry Campaign B', results: '185 leads', cpr: '₹32.40', spend: '₹5,994.00', reach: '—' },
        { label: 'Targeted Investor Lead Set C', results: '100 leads', cpr: '₹49.01', spend: '₹4,901.00', reach: '—' },
        { label: 'High-Efficiency Local Buyer Set D', results: '88 leads', cpr: '₹24.71', spend: '₹2,174.48', reach: '—' },
        { label: 'Custom Commercial Space Test Set', results: '6 leads', cpr: '₹180.48', spend: '₹1,082.88', reach: '—' }
      ]
    }
  },

  // 19. Gangasagar Tourism (PDF P31-32 — Corrected ₹70,088.44!)
  {
    id: 'report-gangasagar',
    companyName: 'Gangasagar Tourism',
    tagline: 'Sacred Pilgrimage Packages, River Cruises & Heritage Expeditions',
    logo: '/assets/brands/gangasagar.png',
    darkLogo: false,
    websiteLink: 'https://www.gangasagar.in/',
    totalCampaigns: '52 campaigns',
    category: 'Brand Awareness',
    industry: 'Cultural Pilgrimage & Heritage Travel',
    reportingPeriod: 'Annual Mela Booking Push',
    campaignObjective: 'Mass Pilgrimage Reach, Page Visits & Link Clicks',
    performanceOverview:
      'Multi-state festival pilgrimage campaign generating 3,566,605 reach and 4,518,187 impressions across 52 campaigns on ₹70,088.44 spend — driving link clicks at ₹0.42–₹0.60 and reach at ₹1.96 CPM.',
    highlightStat: '52 Campaigns · 3.56M Reach · ₹70.0K Spent',
    metrics: {
      totalResults: '52 Campaigns (9,930+ Shown Clicks/Visits)',
      totalResultsLabel: 'Link Clicks & Page Visits',
      totalReach: '3,566,605',
      averageFrequency: '1.27',
      averageCostPerResult: '₹0.42 CPC / ₹1.96 CPM',
      totalBudget: '₹75,000.00',
      totalAmountSpent: '₹70,088.44',
      budgetUtilization: '93.45%',
      remainingBudget: '₹4,911.56'
    },
    charts: {
      trends: [
        { period: 'Week 1', results: 1935, reach: 790000, spent: 968, cpr: 0.50 },
        { period: 'Week 2', results: 2348, reach: 980000, spent: 986, cpr: 0.42 },
        { period: 'Week 3', results: 2431, reach: 1050000, spent: 1118, cpr: 0.46 },
        { period: 'Week 4', results: 1865, reach: 746605, spent: 1119, cpr: 0.60 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/gangasagar_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 52 Campaigns · ₹70,088.44 Total Spent · 3,566,605 Reach · 4,518,187 Impressions',
      anonymizedAdSets: [
        { label: 'National Pilgrimage Awareness Flight', results: '2,748,819 reach', cpr: '₹1.96 CPM', spend: '₹5,387.69', reach: '2,748,819' },
        { label: 'Package Traffic Link Clicks (4 Top Campaigns)', results: '8,579 link clicks', cpr: '₹0.42 – ₹0.60', spend: '₹4,191.12', reach: '—' },
        { label: 'Page Visits & Travel Engagement Set', results: '1,351 page visits', cpr: '₹0.54', spend: '₹729.54', reach: '—' }
      ]
    }
  },

  // 20. LIBA Online (PDF P54)
  {
    id: 'report-libaonline',
    companyName: 'LIBA Online',
    tagline: 'Premier Jesuit Executive Education, Online PGDM & Global Certifications',
    logo: '/assets/brands/libaonline.png',
    darkLogo: false,
    websiteLink: 'https://libaonline.com/',
    totalCampaigns: '3 campaigns',
    category: 'Lead Generation',
    industry: 'Higher Education & Executive Business Degrees',
    reportingPeriod: 'Executive Intake Flight',
    campaignObjective: 'PGDM Lead Forms & Admission Enquiries',
    performanceOverview:
      'High-caliber executive degree marketing across 3 focused campaigns totaling ₹59,712.17 spend, reaching 134,133 professionals and generating 335 admission leads and enquiries.',
    highlightStat: '3 Campaigns · 335 Leads · ₹59.7K Spent',
    metrics: {
      totalResults: '3 Campaigns (222 Forms + 113 Enquiries)',
      totalResultsLabel: 'Executive Candidates',
      totalReach: '134,133',
      averageFrequency: '3.07',
      averageCostPerResult: '₹64.16 – ₹233.30',
      totalBudget: '₹68,000.00',
      totalAmountSpent: '₹59,712.17',
      budgetUtilization: '87.81%',
      remainingBudget: '₹8,287.83'
    },
    charts: {
      trends: [
        { period: 'Enquiries', results: 113, reach: 38000, spent: 7250, cpr: 64.16 },
        { period: 'PGDM A', results: 219, reach: 91000, spent: 51093, cpr: 233.30 },
        { period: 'PGDM B', results: 3, reach: 5133, spent: 1369, cpr: 456.20 },
        { period: 'Total', results: 335, reach: 134133, spent: 59712, cpr: 178.25 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/libaonline_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 3 Campaigns · ₹59,712.17 Total Spent · 134,133 Reach · 3.07 Frequency',
      anonymizedAdSets: [
        { label: 'Online PGDM Lead Form Campaign', results: '219 leads (Form)', cpr: '₹233.30', spend: '₹51,093.38', reach: '—' },
        { label: 'Admission Enquiries Campaign', results: '113 enquiries', cpr: '₹64.16', spend: '₹7,250.18', reach: '—' },
        { label: 'Executive Intake Form Split Test', results: '3 leads (Form)', cpr: '₹456.20', spend: '₹1,368.61', reach: '—' }
      ]
    }
  },

  // 21. Little Ninja Gym (PDF P33-34)
  {
    id: 'report-littleninja',
    companyName: 'Little Ninja Gym',
    tagline: 'Kids Athletic Training, Obstacle Courses & Physical Fitness Academy',
    logo: '/assets/brands/littleninja.svg',
    darkLogo: true,
    websiteLink: 'https://www.instagram.com/littleninjagymbhopal/',
    totalCampaigns: '36 campaigns',
    category: 'Lead Generation',
    industry: 'Youth Athletics & Physical Education',
    reportingPeriod: 'Seasonal Batch Admissions',
    campaignObjective: 'Direct Messaging Inquiries & IG/Page Discovery',
    performanceOverview:
      'Hyper-localized parent acquisition campaign reaching 1,373,371 families at 1.56 frequency across 36 campaigns on ₹47,995.28 spend.',
    highlightStat: '36 Campaigns · 1.37M Reach · ₹47.9K Spent',
    metrics: {
      totalResults: '36 Campaigns (128 Msgs + 142 Visits)',
      totalResultsLabel: 'Parent Inquiries & Visits',
      totalReach: '1,373,371',
      averageFrequency: '1.56',
      averageCostPerResult: '₹33.33 – ₹60.82 Msg',
      totalBudget: '₹55,000.00',
      totalAmountSpent: '₹47,995.28',
      budgetUtilization: '87.26%',
      remainingBudget: '₹7,004.72'
    },
    charts: {
      trends: [
        { period: 'Page/IG', results: 142, reach: 420000, spent: 675, cpr: 4.75 },
        { period: 'Msg A', results: 19, reach: 280000, spent: 1156, cpr: 60.82 },
        { period: 'Msg B', results: 9, reach: 180000, spent: 300, cpr: 33.33 },
        { period: 'Msg C', results: 100, reach: 493371, spent: 3792, cpr: 37.92 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/littleninja_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 36 Campaigns · ₹47,995.28 Total Spent · 1,373,371 Reach · 1.56 Frequency',
      anonymizedAdSets: [
        { label: 'Bhopal Trial Class Messaging Scale', results: '100 conversations', cpr: '₹37.92', spend: '₹3,792.00', reach: '—' },
        { label: 'Additional Trial Inquiry Messaging Sets', results: '28 conversations', cpr: '₹33.33 – ₹60.82', spend: '₹1,455.55', reach: '—' },
        { label: 'Instagram Profile & Page Visits (Parents)', results: '142 visits', cpr: '₹4.26 – ₹5.34', spend: '₹675.12', reach: '—' }
      ]
    }
  },

  // 22. Terratip (PDF P37-38)
  {
    id: 'report-terratip',
    companyName: 'Terratip',
    tagline: 'Actionable Real Estate Market Intelligence & Property Tech Insights',
    logo: '/assets/brands/terratip.svg',
    darkLogo: true,
    websiteLink: 'https://www.terratip.com/',
    totalCampaigns: '9 campaigns',
    category: 'Lead Generation',
    industry: 'PropTech & Real Estate Advisory',
    reportingPeriod: 'Platform User Acquisition',
    campaignObjective: 'Messaging Inquiries & Form Leads',
    performanceOverview:
      'PropTech acquisition campaigns reaching 491,394 property seekers at 1.80 frequency across 9 campaigns on ₹39,604.64 spend — generating 670+ visible leads starting at ₹12.00 each.',
    highlightStat: '9 Campaigns · 491K Reach · ₹12.00 Best CPL',
    metrics: {
      totalResults: '9 Campaigns (670+ Shown Leads)',
      totalResultsLabel: 'Messaging & Form Leads',
      totalReach: '491,394',
      averageFrequency: '1.80',
      averageCostPerResult: '₹12.00 – ₹70.41',
      totalBudget: '₹45,000.00',
      totalAmountSpent: '₹39,604.64',
      budgetUtilization: '88.01%',
      remainingBudget: '₹5,395.36'
    },
    charts: {
      trends: [
        { period: 'Set 1', results: 84, reach: 95000, spent: 1008, cpr: 12.00 },
        { period: 'Set 2', results: 296, reach: 185000, spent: 3765, cpr: 12.72 },
        { period: 'Set 3', results: 97, reach: 105000, spent: 6830, cpr: 70.41 },
        { period: 'Set 4', results: 175, reach: 106394, spent: 12061, cpr: 68.92 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/terratip_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 9 Campaigns · ₹39,604.64 Total Spent · 491,394 Reach · 1.80 Frequency',
      anonymizedAdSets: [
        { label: 'Messaging Inquiries High-Volume Set', results: '296 conversations', cpr: '₹12.72', spend: '₹3,765.12', reach: '—' },
        { label: 'Targeted Investor Lead Set A', results: '175 leads', cpr: '₹68.92', spend: '₹12,061.00', reach: '—' },
        { label: 'Targeted Investor Lead Set B', results: '97 leads', cpr: '₹70.41', spend: '₹6,829.77', reach: '—' },
        { label: 'Low-Cost Messaging Discovery Sets (17–84)', results: '101 conversations', cpr: '₹12.00 – ₹12.18', spend: '₹1,215.06', reach: '—' }
      ]
    }
  },

  // 23. The First Planet (PDF P39-40)
  {
    id: 'report-thefirstplanet',
    companyName: 'The First Planet',
    tagline: 'Strategic Real Estate Advisory & Curated Living Environments',
    logo: '/assets/brands/thefirstplanet.png',
    darkLogo: false,
    websiteLink: 'https://www.thefirstplanet.com/',
    totalCampaigns: '14 campaigns',
    category: 'Lead Generation',
    industry: 'Real Estate Strategy & Land Investment',
    reportingPeriod: 'Project Placement Quarter',
    campaignObjective: 'Direct Messaging Inquiries, Form Leads & Meta Leads',
    performanceOverview:
      'Targeted real estate investor funnel reaching 338,698 buyers at 1.33 frequency across 14 campaigns on ₹37,638.47 ad spend.',
    highlightStat: '14 Campaigns · 338K Reach · ₹37.6K Spent',
    metrics: {
      totalResults: '14 Campaigns (51+ Shown Core Leads)',
      totalResultsLabel: 'Investor Consultations',
      totalReach: '338,698',
      averageFrequency: '1.33',
      averageCostPerResult: '₹61.62 – ₹73.76',
      totalBudget: '₹42,000.00',
      totalAmountSpent: '₹37,638.47',
      budgetUtilization: '89.61%',
      remainingBudget: '₹4,361.53'
    },
    charts: {
      trends: [
        { period: 'Msgs', results: 37, reach: 140000, spent: 2729, cpr: 73.76 },
        { period: 'Forms', results: 3, reach: 45000, spent: 185, cpr: 61.62 },
        { period: 'Meta Leads', results: 11, reach: 90000, spent: 2688, cpr: 244.39 },
        { period: 'Full Flight', results: 51, reach: 63698, spent: 32036, cpr: 113.94 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/thefirstplanet_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 14 Campaigns · ₹37,638.47 Total Spent · 338,698 Reach · 1.33 Frequency',
      anonymizedAdSets: [
        { label: 'Direct Investor Messaging Campaign', results: '37 conversations', cpr: '₹73.76', spend: '₹2,729.12', reach: '—' },
        { label: 'Meta Instant Lead Generation Set', results: '11 Meta leads', cpr: '₹244.39', spend: '₹2,688.29', reach: '—' },
        { label: 'Project Qualification Form Leads', results: '3 form leads', cpr: '₹61.62', spend: '₹184.86', reach: '—' }
      ]
    }
  },

  // 24. Nvara Media (PDF P35-36)
  {
    id: 'report-nvaramedia',
    companyName: 'Nvara Media',
    tagline: 'Strategic Media Planning, Film Distribution & Creative Marketing',
    logo: '/assets/brands/nvaramedia.png',
    darkLogo: false,
    websiteLink: 'https://nvaramedia.com/',
    totalCampaigns: '32 campaigns',
    category: 'Lead Generation',
    industry: 'Media Production & Entertainment Marketing',
    reportingPeriod: 'B2B Client Retainer Flight',
    campaignObjective: 'B2B Lead Forms & Direct Messaging Inquiries',
    performanceOverview:
      'Curated B2B creative agency lead generation across 32 campaigns totaling ₹35,176.48 spend, delivering messaging leads at ₹20.49 and qualified Lead Forms starting at ₹108.87.',
    highlightStat: '32 Campaigns · ₹35.1K Spent · ₹20.49 Best Msg',
    metrics: {
      totalResults: '32 Campaigns (54+ Shown Leads)',
      totalResultsLabel: 'Media Retainer Leads',
      totalReach: '160,000',
      averageFrequency: '2.10',
      averageCostPerResult: '₹20.49 Msg / ₹108.87 Form',
      totalBudget: '₹40,000.00',
      totalAmountSpent: '₹35,176.48',
      budgetUtilization: '87.94%',
      remainingBudget: '₹4,823.52'
    },
    charts: {
      trends: [
        { period: 'Msgs', results: 14, reach: 35000, spent: 287, cpr: 20.49 },
        { period: 'Forms A', results: 16, reach: 50000, spent: 1742, cpr: 108.87 },
        { period: 'Forms B', results: 11, reach: 42000, spent: 1434, cpr: 130.37 },
        { period: 'Forms C', results: 13, reach: 33000, spent: 3323, cpr: 255.60 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/nvaramedia_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 32 Campaigns · ₹35,176.48 Total Spent',
      anonymizedAdSets: [
        { label: 'B2B Lead Form Acquisition Set A', results: '16 leads (Form)', cpr: '₹108.87', spend: '₹1,741.92', reach: '—' },
        { label: 'Media Production Lead Form Set B', results: '11 leads (Form)', cpr: '₹130.37', spend: '₹1,434.07', reach: '—' },
        { label: 'Direct WhatsApp/DM Media Inquiries', results: '14 conversations', cpr: '₹20.49', spend: '₹286.86', reach: '—' },
        { label: 'Additional High-Ticket Retainer Forms (2–5)', results: '13 leads (Form)', cpr: '₹150.04 – ₹388.91', spend: '₹3,323.62', reach: '—' }
      ]
    }
  },

  // 25. GoTravellian (PDF P41-42)
  {
    id: 'report-gotravellian',
    companyName: 'GoTravellian',
    tagline: 'Customized International Holidays, Honeymoons & Group Expeditions',
    logo: '/assets/brands/gotravellian.png',
    darkLogo: false,
    websiteLink: 'https://gotravellian.com/',
    totalCampaigns: '13 campaigns',
    category: 'Lead Generation',
    industry: 'International Tourism & Vacation Planning',
    reportingPeriod: 'Holiday Season Campaign',
    campaignObjective: 'Holiday Package Form Leads, WhatsApp Msgs & IG Visits',
    performanceOverview:
      'Travel discovery & booking funnel reaching 719,596 travelers at 1.22 frequency across 13 campaigns on ₹34,814.20 spend — delivering 266 Form leads, 20 WhatsApp leads, and 3,262 IG visits at ₹0.09.',
    highlightStat: '13 Campaigns · 719K Reach · ₹30.10 Best Lead',
    metrics: {
      totalResults: '286 Leads + 3,262 IG Visits',
      totalResultsLabel: 'Traveler Inquiries & Visits',
      totalReach: '719,596',
      averageFrequency: '1.22',
      averageCostPerResult: '₹30.10 – ₹48.02 CPL',
      totalBudget: '₹40,000.00',
      totalAmountSpent: '₹34,814.20',
      budgetUtilization: '87.03%',
      remainingBudget: '₹5,185.80'
    },
    charts: {
      trends: [
        { period: 'Forms A', results: 25, reach: 110000, spent: 752, cpr: 30.10 },
        { period: 'Forms B', results: 241, reach: 290000, spent: 11573, cpr: 48.02 },
        { period: 'WhatsApp', results: 20, reach: 120000, spent: 603, cpr: 30.17 },
        { period: 'IG Boost', results: 3262, reach: 199596, spent: 294, cpr: 0.09 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/gotravellian_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 13 Campaigns · ₹34,814.20 Total Spent · 719,596 Reach · 1.22 Frequency',
      anonymizedAdSets: [
        { label: 'Holiday Package Lead Form Scale', results: '241 leads (Form)', cpr: '₹48.02', spend: '₹11,572.82', reach: '—' },
        { label: 'Custom Itinerary Form Test Set', results: '25 leads (Form)', cpr: '₹30.10', spend: '₹752.50', reach: '—' },
        { label: 'WhatsApp Direct Vacation Inquiries', results: '20 WhatsApp msgs', cpr: '₹30.17', spend: '₹603.40', reach: '—' },
        { label: 'IG Profile Visits · Destination Reels', results: '3,262 IG visits', cpr: '₹0.09', spend: '₹293.58', reach: '—' }
      ]
    }
  },

  // 26. Namo Aadi (PDF P43-44 — Fixed Industrial B2B Engineering!)
  {
    id: 'report-namoaadi',
    companyName: 'Namo Aadi',
    tagline: 'Industrial CO₂ Reduction, Air Leak Audits & Heat Recovery Systems',
    logo: '/assets/brands/namoaadi.png',
    darkLogo: false,
    websiteLink: 'https://www.namoaadi.com/',
    totalCampaigns: '10 campaigns',
    category: 'Lead Generation',
    industry: 'Industrial Decarbonization & Energy Recovery (B2B)',
    reportingPeriod: 'B2B Industrial Procurement',
    campaignObjective: 'Factory Energy Audit Forms & Technical Link Clicks',
    performanceOverview:
      'High-intent B2B manufacturing lead generation reaching 117,085 industrial decision-makers at 1.95 frequency across 10 campaigns on ₹28,260.76 spend — delivering 137 qualified Lead Forms and 241 link clicks.',
    highlightStat: '10 Campaigns · 117K Reach · ₹28.2K Spent',
    metrics: {
      totalResults: '137 Form Leads + 241 Link Clicks',
      totalResultsLabel: 'Factory B2B Inquiries',
      totalReach: '117,085',
      averageFrequency: '1.95',
      averageCostPerResult: '₹159.27 – ₹262.10 Form',
      totalBudget: '₹32,000.00',
      totalAmountSpent: '₹28,260.76',
      budgetUtilization: '88.31%',
      remainingBudget: '₹3,739.24'
    },
    charts: {
      trends: [
        { period: 'Form A', results: 52, reach: 38000, spent: 9531, cpr: 183.28 },
        { period: 'Form B', results: 37, reach: 31000, spent: 9698, cpr: 262.10 },
        { period: 'Form C', results: 48, reach: 32000, spent: 7645, cpr: 159.27 },
        { period: 'Clicks', results: 241, reach: 16085, spent: 347, cpr: 1.44 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/namoaadi_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 10 Campaigns · ₹28,260.76 Total Spent · 117,085 Reach · 1.95 Frequency',
      anonymizedAdSets: [
        { label: 'Heat Recovery Unit (HRU) Plant Leads A', results: '52 leads (Form)', cpr: '₹183.28', spend: '₹9,530.56', reach: '—' },
        { label: 'Compressed Air Leak Audit Leads', results: '48 leads (Form)', cpr: '₹159.27', spend: '₹7,644.96', reach: '—' },
        { label: 'CO₂ Reduction & Industrial Efficiency Leads', results: '37 leads (Form)', cpr: '₹262.10', spend: '₹9,697.70', reach: '—' },
        { label: 'Technical Solutions Link Traffic', results: '241 link clicks', cpr: '₹1.44', spend: '₹347.04', reach: '—' }
      ]
    }
  },

  // 27. Aadi Ushmaa (PDF P45-46)
  {
    id: 'report-aadiushmaa',
    companyName: 'Aadi Ushmaa',
    tagline: 'Thermal Engineering & Plate Heat Exchanger Solutions',
    logo: '/assets/brands/aadiushmaa.png',
    darkLogo: false,
    websiteLink: 'https://www.aadiushmaa.com/',
    totalCampaigns: '6 campaigns',
    category: 'Lead Generation',
    industry: 'Thermal Industrial Equipment & Heavy Engineering',
    reportingPeriod: 'B2B Procurement Cycle',
    campaignObjective: 'Industrial Form Leads & Technical Webinar Registrations',
    performanceOverview:
      'High-specification engineering procurement campaigns reaching 94,438 plant decision-makers at 3.64 frequency across 6 campaigns on ₹22,722.85 spend — generating 123 Form leads and 24 webinar responses.',
    highlightStat: '6 Campaigns · 94K Reach · 3.64x Freq',
    metrics: {
      totalResults: '123 Form Leads + 24 Webinar Regs',
      totalResultsLabel: 'Engineering Inquiries',
      totalReach: '94,438',
      averageFrequency: '3.64',
      averageCostPerResult: '₹146.91 Best Form / ₹3.52 Reg',
      totalBudget: '₹26,000.00',
      totalAmountSpent: '₹22,722.85',
      budgetUtilization: '87.39%',
      remainingBudget: '₹3,277.15'
    },
    charts: {
      trends: [
        { period: 'Form A', results: 40, reach: 26000, spent: 5876, cpr: 146.91 },
        { period: 'Form B', results: 15, reach: 18000, spent: 2542, cpr: 169.45 },
        { period: 'Form C', results: 58, reach: 32000, spent: 10469, cpr: 180.50 },
        { period: 'Webinar', results: 24, reach: 18438, spent: 84, cpr: 3.52 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/aadiushmaa_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 6 Campaigns · ₹22,722.85 Total Spent · 94,438 Reach · 3.64 Frequency',
      anonymizedAdSets: [
        { label: 'Plate Heat Exchanger B2B Lead Forms A', results: '58 leads (Form)', cpr: '₹180.50', spend: '₹10,469.00', reach: '—' },
        { label: 'Industrial Cooling Procurement Forms B', results: '40 leads (Form)', cpr: '₹146.91', spend: '₹5,876.40', reach: '—' },
        { label: 'Engineering Technical Director Forms', results: '25 leads (Form)', cpr: '₹169.45 – ₹365.17', spend: '₹6,193.45', reach: '—' },
        { label: 'Thermal Engineering Webinar Responses', results: '24 event responses', cpr: '₹3.52', spend: '₹84.48', reach: '—' }
      ]
    }
  },

  // 28. Makes360 (PDF P47)
  {
    id: 'report-makes360',
    companyName: 'Makes360',
    tagline: 'Digital Growth Agency, Product Design & Web Development',
    logo: '/assets/brands/makes360.png',
    darkLogo: false,
    websiteLink: 'https://www.makes360.com/',
    totalCampaigns: '1 campaign',
    category: 'Lead Generation',
    industry: 'Digital Agency & Custom Software Services',
    reportingPeriod: 'Single-Campaign B2B Sprint',
    campaignObjective: 'Enterprise Product Consultations & Form Leads',
    performanceOverview:
      'Focused single-campaign B2B lead sprint reaching 114,061 founders and decision-makers at 1.26 frequency, delivering 75 verified Lead Form submissions at ₹243.03 CPR on ₹18,226.99 spend.',
    highlightStat: '1 Campaign · 75 Leads · ₹243.03 CPL',
    metrics: {
      totalResults: '75 Leads (Form)',
      totalResultsLabel: 'Project Inquiries',
      totalReach: '114,061',
      averageFrequency: '1.26',
      averageCostPerResult: '₹243.03',
      totalBudget: '₹20,000.00',
      totalAmountSpent: '₹18,226.99',
      budgetUtilization: '91.13%',
      remainingBudget: '₹1,773.01'
    },
    charts: {
      trends: [
        { period: 'Week 1', results: 18, reach: 28000, spent: 4600, cpr: 255 },
        { period: 'Week 2', results: 24, reach: 36000, spent: 5700, cpr: 237 },
        { period: 'Week 3', results: 23, reach: 35000, spent: 5500, cpr: 239 },
        { period: 'Week 4', results: 10, reach: 15061, spent: 2427, cpr: 242 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/makes360_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 1 Campaign · 75 Leads (Form) · ₹18,226.99 Spent · 114,061 Reach',
      anonymizedAdSets: [
        { label: 'Makes360 Primary B2B Lead Form Campaign', results: '75 leads (Form)', cpr: '₹243.03', spend: '₹18,226.99', reach: '114,061' }
      ]
    }
  },

  // 29. Fincrest India (PDF P49)
  {
    id: 'report-fincrestindia',
    companyName: 'Fincrest India',
    tagline: 'Strategic Wealth Management, Mutual Funds & Financial Advisory',
    logo: '/assets/brands/fincrestindia.svg',
    darkLogo: true,
    websiteLink: 'https://fincrestindia.com/',
    totalCampaigns: '1 campaign',
    category: 'Lead Generation',
    industry: 'Financial Advisory & Wealth Planning',
    reportingPeriod: 'Single-Campaign Lead Surge',
    campaignObjective: 'Wealth & Financial Advisory Form Leads',
    performanceOverview:
      'High-efficiency single-campaign investor funnel reaching 17,645 professionals at 2.26 frequency, delivering 991 Lead Form submissions at ₹16.04 CPL on ₹15,894.31 total spend.',
    highlightStat: '1 Campaign · 991 Leads @ ₹16.04',
    metrics: {
      totalResults: '991 Leads (Form)',
      totalResultsLabel: 'Wealth Inquiries',
      totalReach: '17,645',
      averageFrequency: '2.26',
      averageCostPerResult: '₹16.04',
      totalBudget: '₹18,000.00',
      totalAmountSpent: '₹15,894.31',
      budgetUtilization: '88.30%',
      remainingBudget: '₹2,105.69'
    },
    charts: {
      trends: [
        { period: 'Week 1', results: 220, reach: 4100, spent: 3529, cpr: 16.04 },
        { period: 'Week 2', results: 310, reach: 5500, spent: 4972, cpr: 16.04 },
        { period: 'Week 3', results: 320, reach: 5600, spent: 5133, cpr: 16.04 },
        { period: 'Week 4', results: 141, reach: 2445, spent: 2260, cpr: 16.04 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/fincrestindia_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 1 Campaign · 991 Leads (Form) @ ₹16.04 · ₹15,894.31 Spent',
      anonymizedAdSets: [
        { label: 'Fincrest Wealth Portfolio Lead Form Campaign', results: '991 leads (Form)', cpr: '₹16.04', spend: '₹15,894.31', reach: '17,645' }
      ]
    }
  },

  // 30. Fragranzia (PDF P48)
  {
    id: 'report-fragranzia',
    companyName: 'Fragranzia',
    tagline: 'Artisanal Luxury Perfumes, Attars & Long-Lasting Fragrances',
    logo: '/assets/brands/fragranzia.png',
    darkLogo: false,
    websiteLink: 'https://fragranzia.in/',
    totalCampaigns: '13 campaigns',
    category: 'E-commerce',
    industry: 'Luxury Fragrance & Personal Care',
    reportingPeriod: 'D2C Perfume Launch',
    campaignObjective: 'Direct Website Purchases, Meta Leads & Link Clicks',
    performanceOverview:
      'Multi-funnel fragrance campaigns reaching 189,411 enthusiasts at 1.20 frequency across 13 campaigns on ₹14,500.97 total spend.',
    highlightStat: '13 Campaigns · 189K Reach · ₹14.5K Spent',
    metrics: {
      totalResults: '9 Purchases + 26 Leads + 215 Clicks',
      totalResultsLabel: 'Orders & Store Traffic',
      totalReach: '189,411',
      averageFrequency: '1.20',
      averageCostPerResult: '₹21.52 Lead / ₹2.19 Click',
      totalBudget: '₹16,000.00',
      totalAmountSpent: '₹14,500.97',
      budgetUtilization: '90.63%',
      remainingBudget: '₹1,499.03'
    },
    charts: {
      trends: [
        { period: 'Purchases', results: 9, reach: 68000, spent: 9918, cpr: 1102.00 },
        { period: 'Meta Leads', results: 26, reach: 42000, spent: 560, cpr: 21.52 },
        { period: 'Clicks', results: 215, reach: 48000, spent: 471, cpr: 2.19 },
        { period: 'Retarget', results: 40, reach: 31411, spent: 3552, cpr: 88.80 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/fragranzia_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 13 Campaigns · ₹14,500.97 Total Spent · 189,411 Reach · 1.20 Frequency',
      anonymizedAdSets: [
        { label: 'Direct Perfume E-Commerce Purchase Sets', results: '9 purchases', cpr: '₹1,029.83 – ₹1,663.16', spend: '₹9,918.30', reach: '—' },
        { label: 'Fragrance Collector Meta Leads', results: '26 Meta leads', cpr: '₹21.52', spend: '₹559.52', reach: '—' },
        { label: 'Storefront Discovery Link Clicks', results: '215 link clicks', cpr: '₹2.19', spend: '₹470.85', reach: '—' }
      ]
    }
  },

  // 31. Jivdani Hospital (PDF P51)
  {
    id: 'report-jivdanihospital',
    companyName: 'Jivdani Hospital',
    tagline: 'Multi-Specialty Healthcare, Critical Care & Emergency Services',
    logo: '/assets/brands/jivdanihospital.png',
    darkLogo: false,
    websiteLink: 'https://jivdanihospital.com/',
    totalCampaigns: '1 campaign',
    category: 'Lead Generation',
    industry: 'Hospital & Emergency Healthcare Services',
    reportingPeriod: 'Single-Campaign Call Drive',
    campaignObjective: 'Direct Patient Phone Calls & OPD Inquiries',
    performanceOverview:
      'High-impact regional healthcare campaign delivering 458,167 impressions across 187,745 citizens at 2.44 frequency — driving 696 placed patient calls at ₹16.28 per call on ₹11,330.91 spend.',
    highlightStat: '1 Campaign · 696 Calls @ ₹16.28 · 458K Impr',
    metrics: {
      totalResults: '696 Calls Placed',
      totalResultsLabel: 'Verified Patient Calls',
      totalReach: '187,745',
      averageFrequency: '2.44',
      averageCostPerResult: '₹16.28',
      totalBudget: '₹13,000.00',
      totalAmountSpent: '₹11,330.91',
      budgetUtilization: '87.16%',
      remainingBudget: '₹1,669.09'
    },
    charts: {
      trends: [
        { period: 'Week 1', results: 160, reach: 45000, spent: 2605, cpr: 16.28 },
        { period: 'Week 2', results: 220, reach: 58000, spent: 3582, cpr: 16.28 },
        { period: 'Week 3', results: 215, reach: 57000, spent: 3500, cpr: 16.28 },
        { period: 'Week 4', results: 101, reach: 27745, spent: 1644, cpr: 16.28 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/jivdanihospital_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 1 Campaign · 696 Calls Placed @ ₹16.28 · 187,745 Reach · 458,167 Impressions',
      anonymizedAdSets: [
        { label: 'Jivdani Hospital Direct Call Placement Campaign', results: '696 calls placed', cpr: '₹16.28', spend: '₹11,330.91', reach: '187,745' }
      ]
    }
  },

  // 32. The Awadh Palace (PDF P53 — Corrected ₹7,882.15!)
  {
    id: 'report-theawadhpalace',
    companyName: 'The Awadh Palace',
    tagline: 'Royal Heritage Banquets, Destination Weddings & Luxury Hospitality',
    logo: '/assets/brands/theawadhpalace.png',
    darkLogo: false,
    websiteLink: 'https://theawadhpalace.com/',
    totalCampaigns: '12 campaigns',
    category: 'Lead Generation',
    industry: 'Luxury Weddings & Heritage Hospitality',
    reportingPeriod: 'Wedding Season Booking Drive',
    campaignObjective: 'Direct Banquet Calls, Messaging Inquiries & Local Reach',
    performanceOverview:
      'High-efficiency local wedding & banquet marketing across 12 campaigns on ₹7,882.15 total spend — driving 158 messaging inquiries (₹15.98–₹49.91), 25 calls placed (₹63.27), and 231 interactions.',
    highlightStat: '12 Campaigns · ₹7.8K Spent · ₹15.98 Best Lead',
    metrics: {
      totalResults: '183 Calls & Msgs + 231 Interactions',
      totalResultsLabel: 'Wedding & Banquet Leads',
      totalReach: '64,000+',
      averageFrequency: '1.88',
      averageCostPerResult: '₹15.98 – ₹63.27',
      totalBudget: '₹10,000.00',
      totalAmountSpent: '₹7,882.15',
      budgetUtilization: '78.82%',
      remainingBudget: '₹2,117.85'
    },
    charts: {
      trends: [
        { period: 'Msg A', results: 48, reach: 16000, spent: 767, cpr: 15.98 },
        { period: 'Msg B', results: 49, reach: 15000, spent: 1492, cpr: 30.44 },
        { period: 'Calls', results: 25, reach: 13628, spent: 1582, cpr: 63.27 },
        { period: 'Msg C', results: 61, reach: 19372, spent: 3045, cpr: 49.91 }
      ]
    },
    screenshot: {
      images: ['/assets/proofs/clients/theawadhpalace_ads.jpg'],
      caption: 'Meta Ads Manager Proof — 12 Campaigns · ₹7,882.15 Total Spent',
      anonymizedAdSets: [
        { label: 'Wedding Banquet Direct Messaging A', results: '48 conversations', cpr: '₹15.98', spend: '₹767.04', reach: '—' },
        { label: 'Wedding Banquet Direct Messaging B', results: '49 conversations', cpr: '₹30.44', spend: '₹1,491.56', reach: '—' },
        { label: 'Reception & Venue Booking Messaging C', results: '61 conversations', cpr: '₹49.91', spend: '₹3,044.51', reach: '—' },
        { label: 'Direct Venue Booking Calls', results: '25 calls placed', cpr: '₹63.27', spend: '₹1,581.75', reach: '—' },
        { label: 'Banquet Interactions & Local Reach Flight', results: '231 interactions', cpr: '₹1.36 / ₹5.08 CPM', spend: '₹412.57', reach: '19,372' }
      ]
    }
  }
];
