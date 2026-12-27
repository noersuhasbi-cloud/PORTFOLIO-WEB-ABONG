export type CaseStudyCategory =
  | 'All'
  | 'Flagship Turnaround'
  | 'Enterprise ERP & Super App'
  | 'Live Product Builds (ERP & POS)'
  | 'Research & Editorial';

export type AccentDomain = 'cobalt' | 'emerald' | 'teal' | 'coral' | 'amber';

export type CaseVisualPattern =
  | 'medical-rescue'
  | 'super-app'
  | 'multi-sector-erp'
  | 'warkop-live'
  | 'grocemart-live'
  | 'holding-finance'
  | 'barcode-wms'
  | 'omnichannel-retail'
  | 'fleet-ops'
  | 'higher-ed-erp'
  | 'grocery-blueprint'
  | 'executive-editorial';

export interface ProductPreviewTab {
  id: string;
  label: string;
  caption: string;
  imageUrl: string; // Populate with real screenshot path (e.g. "/assets/grocemart-dashboard.png")
  replicaType: 'warkop-web' | 'warkop-pos' | 'grocemart-dashboard' | 'grocemart-login';
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  indexLabel: string;
  title: string;
  shortSummary: string;
  categories: Exclude<CaseStudyCategory, 'All'>[];
  accent: AccentDomain;
  badge?: string;
  visualPattern: CaseVisualPattern;
  role: string;
  sector: string;
  organization: string;
  timeline: string;
  techStack: string[];
  problemContext: string[];
  strategicActions: {
    phase: string;
    title: string;
    detail: string;
  }[];
  impactMetrics: CaseStudyMetric[];
  deliverables: string[];
  competitiveMatrix?: {
    platform: string;
    multiUom: string;
    fefoExpiry: string;
    cashierControl: string;
    smeFit: string;
  }[];
  productPreviews?: ProductPreviewTab[];
  liveUrl?: string;
  liveLabel?: string;
  inquiryTopic: InquiryTopic;
}

export interface EditorialArticle {
  id: string;
  title: string;
  category: string;
  accent: AccentDomain;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
  linkedinUrl: string;
}

export interface CompetencyColumn {
  id: string;
  number: string;
  title: string;
  accent: AccentDomain;
  subtitle: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  accent: AccentDomain;
}

export interface KpiMetric {
  value: string;
  label: string;
  sublabel: string;
  accent: AccentDomain;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  credentialId: string;
  verifiedLabel: string;
  accent: AccentDomain;
}

export interface EducationItem {
  institution: string;
  programs: string[];
  focus: string;
}

export interface CareerEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export type InquiryTopic =
  | 'Full-Time Senior Leadership Role'
  | 'ERP Turnaround & Solution Advisory'
  | 'Product Architecture & Commercial Systems'
  | 'Speaking & Editorial Collaboration';

/**
 * Replaceable media slots — drop your real screenshot/portrait paths into /public/assets/
 * and set these paths to instantly replace the built-in architectural/UI replicas.
 */
export const MEDIA_ASSETS = {
  portraitImg: '', // e.g. '/assets/suhasbi-portrait.jpg'
  warkopWebImg: '', // e.g. '/assets/warkop-web.png'
  warkopPosImg: '', // e.g. '/assets/warkop-pos.png'
  grocemartDashboardImg: '', // e.g. '/assets/grocemart-dashboard.png'
  grocemartLoginImg: '', // e.g. '/assets/grocemart-login.png'
};

export const PORTFOLIO_DATA = {
  profile: {
    fullName: 'Mochammad Noer Suhasbi',
    wordmark: 'SUHASBI',
    roleTitle: 'Senior ERP Project Manager, Solution Architect & Commercial Systems Strategist',
    availability: 'Available for Senior Leadership & ERP Advisory',
    location: 'Jakarta, Indonesia',
    email: 'noer.suhasbi@email.com',
    linkedinUrl: 'https://www.linkedin.com/in/mochammadnoersuhasbi',
    linkedinFollowers: '13K+',
    portraitUrl: MEDIA_ASSETS.portraitImg,
    portraitBadge: 'Odoo 17 Certified · Lead Specialist',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Methodology', href: '#methodology' },
    { label: 'Credentials', href: '#credentials' },
    { label: 'Insights', href: '#insights' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'ERP TURNAROUND • SOLUTION ARCHITECTURE • COMMERCIAL SYSTEMS',
    headlineLeading: 'Rescuing Complex Systems. Engineering ',
    headlineHighlight: 'Commercial Growth.',
    subheadline:
      'Senior IT Project Manager, Solution Architect & Certified Odoo 17 Functional Consultant with 5+ years of end-to-end leadership—uniting Enterprise ERP delivery, multi-branch retail & F&B product architecture, hyperlocal commercial marketing, and executive storytelling.',
    primaryCta: 'Explore 12 Case Studies',
    secondaryCta: 'Executive Profile & Credentials',
    proofPills: [
      {
        id: 'medical-erp-turnaround',
        accent: 'teal' as AccentDomain,
        title: '5-Month Medical ERP Turnaround',
        detail: '100% Satu Sehat & Bea Cukai Compliance',
      },
      {
        id: 'super-app-consolidation',
        accent: 'cobalt' as AccentDomain,
        title: 'Super App Consolidation',
        detail: '60K–150K Active Users across 8+ Brands',
      },
      {
        id: 'grocemart-erp-prototype',
        accent: 'emerald' as AccentDomain,
        title: 'GroceMart ERP Prototype',
        detail: '8 Modules · 6 Branches · FEFO & BPJPH/BPOM',
      },
      {
        id: 'warkop-pd-28-commerce-os',
        accent: 'coral' as AccentDomain,
        title: 'Warkop PD 28 Live Lab',
        detail: 'Offline-First POS + Local Growth Engine',
      },
    ],
  },

  trustStrip: [
    'Odoo 17 Functional Certified',
    'Microsoft AI Product Manager',
    'University of London (Corporate & Marketing Strategy)',
    'Harvard Business Review',
    'Copenhagen Business School',
    'S1 Communication (UT)',
    '13K+ LinkedIn Network',
  ],

  kpis: [
    {
      value: '5+ Yrs',
      label: 'End-to-End ERP Leadership',
      sublabel: 'Multi-Industry & Fast-Track Lead Specialist',
      accent: 'cobalt',
    },
    {
      value: '8+ & 7+1',
      label: 'Enterprise Rollouts & Rescues',
      sublabel: 'Super Apps, Multi-Sector ERPs & Critical Turnarounds',
      accent: 'emerald',
    },
    {
      value: '60K–150K',
      label: 'Active Ecosystem Users',
      sublabel: 'Consolidated & 150+ Daily Concurrent ERP Operators',
      accent: 'coral',
    },
    {
      value: '99.2%',
      label: 'Peak Inventory Accuracy',
      sublabel: '& 48% Faster Holding Financial Consolidation',
      accent: 'teal',
    },
    {
      value: '13K+',
      label: 'LinkedIn Executive Network',
      sublabel: '& Organic Thought Leadership Reach',
      accent: 'amber',
    },
  ] as KpiMetric[],

  about: {
    eyebrow: 'THE UNIFIED ARCHETYPE',
    headline:
      "Systems don't fail because of code. They fail when business logic, people, and clarity break down.",
    intro:
      'Combining a Bachelor of Communication (S1, Universitas Terbuka), 5+ years of hands-on Enterprise ERP leadership, and deep roots in commercial marketing & journalism forges one rare end-to-end operator who can diagnose a database schema in the morning and align a boardroom by afternoon.',
    pillars: [
      {
        number: '01',
        accent: 'cobalt' as AccentDomain,
        title: 'IT ERP & Architecture',
        description:
          'Rescuing deadlocked enterprise rollouts, designing Oracle Apex & Odoo ecosystems, building modular multi-branch Grocery ERPs (FEFO, BPJPH/BPOM, COA), BPR, Barcode WMS, ITIL audits, and regulatory compliance pipelines (Satu Sehat & Bea Cukai).',
      },
      {
        number: '02',
        accent: 'coral' as AccentDomain,
        title: 'Commercial & Marketing Strategy',
        description:
          'Connecting backend ledgers to frontline revenue—multi-brand cross-selling (+35%), omnichannel sync (0% oversell), hyperlocal Google Maps & WhatsApp conversion funnels, and high-converting B2B/B2C storefront architecture.',
      },
      {
        number: '03',
        accent: 'emerald' as AccentDomain,
        title: 'Executive Writing & Change Adoption',
        description:
          'Turning technical ambiguity into airtight Business Requirement Specifications (BRS), aligning C-Suite expectations with frontline operators, converting heavy user resistance into daily adoption, and scaling authority across a 13K+ LinkedIn network.',
      },
    ],
  },

  competencyMatrix: [
    {
      id: 'pm-ba',
      number: '01',
      title: 'Project Management & Business Analysis',
      accent: 'cobalt',
      subtitle: 'Governance, Triage & Delivery Discipline',
      items: [
        'PMP & Hybrid Waterfall-Agile Governance',
        'Business Process Reengineering (BPR)',
        'Requirements Engineering (Bulletproof BRS)',
        'Crisis Turnaround Triage & Partial Go-Live',
        'Risk Control, UAT Sign-Off & Change Management',
      ],
    },
    {
      id: 'tech-erp',
      number: '02',
      title: 'Technology, ERP & Product Architecture',
      accent: 'teal',
      subtitle: 'Full-Stack Enterprise & Retail Systems',
      items: [
        'Odoo 17 ERP (EMR, Inventory, Manufacturing/BOM, POS, Purchase, Sales, Financials)',
        'Oracle Apex, Super App & RESTful/WebSocket API Architecture',
        'Multi-Branch Retail ERP (FEFO, Multi-UOM, QRIS Telemetry)',
        'Offline-First POS & Immutable Financial Ledgers',
        'ITIL Audit, Python/SQL Diagnostics & AI Product Management',
      ],
    },
    {
      id: 'domains-growth',
      number: '03',
      title: 'Industry Domains & Commercial Growth',
      accent: 'coral',
      subtitle: 'Vertical Mastery & Frontline Revenue',
      items: [
        'Healthcare & Medical Aesthetics (EMR, Satu Sehat, Bea Cukai)',
        'Modern Organic & Grocery Retail (BPJPH/BPOM, FEFO Shrinkage Control)',
        'Supply Chain, Logistics & Barcode WMS',
        'F&B Chains, Micro-Retail POS, Omnichannel Skincare & Laundry',
        'Higher Education ERP, Hyperlocal SEO & Conversion Copywriting',
      ],
    },
  ] as CompetencyColumn[],

  caseCategories: [
    'All',
    'Flagship Turnaround',
    'Enterprise ERP & Super App',
    'Live Product Builds (ERP & POS)',
    'Research & Editorial',
  ] as CaseStudyCategory[],

  caseStudies: [
    {
      id: 'medical-erp-turnaround',
      indexLabel: 'CASE 01',
      title: 'Medical Enterprise ERP Turnaround in 5 Months (BSD Plastic Surgery Clinic Ecosystem)',
      shortSummary:
        'Rescued a 1+ year deadlocked international plastic surgery clinic ERP in BSD to 100% Satu Sehat EMR & Bea Cukai compliance with zero operational downtime.',
      categories: ['Flagship Turnaround', 'Enterprise ERP & Super App'],
      accent: 'teal',
      badge: 'FLAGSHIP RESCUE',
      visualPattern: 'medical-rescue',
      role: 'Senior IT Project Manager & Delivery Lead',
      sector: 'Healthcare & Medical Aesthetics',
      organization: 'BSD International Plastic Surgery Clinical Ecosystem',
      timeline: '5 Months (3m Analysis + 2m Remediation)',
      techStack: [
        'Enterprise ERP',
        'EMR Integration',
        'Satu Sehat API',
        'Bea Cukai Compliance',
        'Pharmacy & Stock Opname Ledger',
      ],
      problemContext: [
        'High-profile international-standard plastic surgery clinic in BSD’s creative economic zone hosting visiting specialist surgeons from South Korea.',
        'After 1+ year of ERP deadlock, the prior system had been used for only 4 months before switching to a new ERP—leaving urgent regulatory compliance (Satu Sehat EMR reporting & Bea Cukai controlled medical supply oversight) severely exposed.',
        'Physical patient bookings and surgical schedules were already live, making an abrupt "big bang" shutdown impossible while frontline admins, nurses, pharmacists, and finance teams suffered acute change fatigue.',
      ],
      strategicActions: [
        {
          phase: 'Months 1–3',
          title: 'Forensic Scope Audit & Clinical BPR',
          detail:
            'Conducted deep floor-level shadowing across front-desk intake, surgical coordination, nursing stations, pharmacy dispensing, and finance to map real patient-to-ledger truth and freeze an unambiguous BRS.',
        },
        {
          phase: 'Month 4 (Middle Ground)',
          title: 'Phased Partial Go-Live & Regulatory Shielding',
          detail:
            'Rejected risky all-or-nothing cutover; deployed a disciplined Middle Ground partial go-live prioritizing Satu Sehat EMR payload compliance and Bea Cukai batch/import tracking immediately.',
        },
        {
          phase: 'Month 5',
          title: 'End-to-End Clinical & Financial Cutover',
          detail:
            'Unified patient registration, clinical EMR, pharmacy stock opname, and automated general ledger postings across all departments with role-specific SOPs and floor hypercare.',
        },
      ],
      impactMetrics: [
        { value: '5 Months', label: 'Full Rescue (3m Audit + 2m Remediation)' },
        { value: '100%', label: 'Satu Sehat & Bea Cukai Compliance' },
        { value: '0 Hours', label: 'Clinical Operational Downtime' },
      ],
      deliverables: [
        'Forensic Clinical Gap & Risk Register',
        'Satu Sehat EMR & Bea Cukai Compliance Architecture',
        'Middle-Ground Phased Cutover Playbook',
        'End-to-End Admin → Nurse → Pharmacy → Finance SOPs',
      ],
      inquiryTopic: 'ERP Turnaround & Solution Advisory',
    },
    {
      id: 'super-app-consolidation',
      indexLabel: 'CASE 02',
      title: 'Multi-Brand Super App Ecosystem Consolidation (8+ Brands · 60K–150K Users)',
      shortSummary:
        'Consolidated 8+ fragmented consumer brands into a unified Super App loyalty and commerce backbone, driving +35% cross-brand conversion across 60K–150K active users.',
      categories: ['Enterprise ERP & Super App'],
      accent: 'cobalt',
      badge: 'ENTERPRISE SCALE',
      visualPattern: 'super-app',
      role: 'Solution Architect & Digital Ecosystem PM',
      sector: 'Multi-Brand Consumer & Retail Holding',
      organization: 'Multi-Brand Retail & Hospitality Group',
      timeline: '12 Months · Multi-Release Program',
      techStack: [
        'Super App Architecture',
        'RESTful & WebSocket APIs',
        'Unified Loyalty CRM',
        'Odoo ERP Backend',
        'Cross-Brand Wallet',
      ],
      problemContext: [
        'Holding group operated 8+ distinct consumer brands on siloed apps, disconnected POS databases, and separate promotional budgets—preventing unified customer identity or cross-brand retention.',
        'Marketing spend leaked into repetitive customer re-acquisition while finance struggled to reconcile voucher liabilities and loyalty point burn rates across subsidiaries.',
      ],
      strategicActions: [
        {
          phase: 'Phase 01',
          title: 'Unified Identity & API Gateway Blueprint',
          detail:
            'Architected a single SSO customer profile and real-time RESTful/WebSocket API layer synchronizing order events, tier balances, and promo eligibility between mobile endpoints and ERP back-offices.',
        },
        {
          phase: 'Phase 02',
          title: 'Cross-Brand Commercial & Loyalty Engine',
          detail:
            'Engineered earn-and-burn mechanics enabling customers acquired through one flagship brand to seamlessly discover and redeem offers across all 8+ sister brands.',
        },
        {
          phase: 'Phase 03',
          title: 'Phased Brand Onboarding & Telemetry',
          detail:
            'Migrated 60K–150K active users across staged release cohorts with zero wallet balance discrepancies and real-time executive cohort dashboards.',
        },
      ],
      impactMetrics: [
        { value: '60K–150K', label: 'Consolidated Active Ecosystem Users' },
        { value: '8+ Brands', label: 'Unified Under One Super App' },
        { value: '+35%', label: 'Multi-Brand Cross-Selling Lift' },
      ],
      deliverables: [
        'Super App Domain & API Integration Spec',
        'Cross-Brand Loyalty Liability Accounting Flow',
        'Staged User Migration & Rollback Governance',
        'Executive Commercial Conversion Telemetry',
      ],
      inquiryTopic: 'Product Architecture & Commercial Systems',
    },
    {
      id: 'multi-sector-erp-scale',
      indexLabel: 'CASE 03',
      title: 'Scaling 7+1 Multi-Sector Enterprise ERP Implementations (Fast-Track Lead)',
      shortSummary:
        'Delivered 7 enterprise ERP deployments and 1 critical reimplementation rescue over 2.5 years for 150+ daily concurrent operators across Supply Chain, Education & F&B.',
      categories: ['Flagship Turnaround', 'Enterprise ERP & Super App'],
      accent: 'cobalt',
      visualPattern: 'multi-sector-erp',
      role: 'Lead ERP Specialist & IT Project Manager',
      sector: 'Supply Chain · Education · F&B',
      organization: 'Lintang Utama Infotek',
      timeline: '2.5 Years · Fast-Track Lead Specialist',
      techStack: [
        'Odoo 17 ERP',
        'Hybrid Waterfall-Agile',
        'BRS Governance',
        'Inventory & BOM',
        'Financial Accounting',
      ],
      problemContext: [
        'Enterprise clients routinely initiated ERP programs with incomplete operational scopes, heavy spreadsheet dependency, and skepticism from mid-level department heads.',
        'Needed a repeatable delivery architecture capable of scaling simultaneous rollouts across vastly different verticals—from multi-warehouse distributors to F&B chains and academic institutions.',
      ],
      strategicActions: [
        {
          phase: 'Governance',
          title: 'Bulletproof BRS & Scope Lock Standard',
          detail:
            'Instituted unambiguous Business Requirement Specifications signed off by C-Level sponsors and operational leads before custom development began—eliminating scope drift.',
        },
        {
          phase: 'Delivery',
          title: 'Hybrid Waterfall-Agile Execution',
          detail:
            'Locked core chart-of-accounts, stock valuation, and approval matrices upfront while running bi-weekly agile demos with department super-users to refine frontline usability.',
        },
        {
          phase: 'Adoption',
          title: 'Parallel Runs & Hypercare Accountability',
          detail:
            'Enforced structured UAT sign-off gates and 30-day post-cutover adoption tracking until 150+ concurrent operators ran live daily workflows without shadow Excel files.',
        },
      ],
      impactMetrics: [
        { value: '7 + 1', label: 'Enterprise Rollouts + Critical Rescue' },
        { value: '150+', label: 'Daily Concurrent ERP Operators' },
        { value: '3+ Sectors', label: 'Supply Chain, Education & F&B' },
      ],
      deliverables: [
        'Reusable Enterprise BRS Framework',
        'Hybrid Waterfall-Agile PMO Playbook',
        'Cross-Sector Odoo Functional Blueprints',
        'Super-User UAT & Hypercare Scorecards',
      ],
      inquiryTopic: 'Full-Time Senior Leadership Role',
    },
    {
      id: 'warkop-pd-28-commerce-os',
      indexLabel: 'CASE 04',
      title: 'Warkop PD 28 — Micro-Enterprise Commerce OS & Local Growth Engine',
      shortSummary:
        'Founder-led live F&B field lab uniting an offline-first POS with immutable cash/kasbon ledgers, B2B Jumat Berkah conversion web storefront, and hyperlocal Google Maps SEO.',
      categories: ['Live Product Builds (ERP & POS)'],
      accent: 'coral',
      badge: 'LIVE FIELD LAB',
      visualPattern: 'warkop-live',
      role: 'Product Architect & Commercial Strategist',
      sector: 'Micro-Enterprise F&B & Local Retail',
      organization: 'Warkop PD 28 (Live Operating Field Lab)',
      timeline: 'Live Production Operating System',
      techStack: [
        'Offline-First POS',
        'Immutable Cash & Kasbon Ledger',
        '2-Min Background Sync',
        'Conversion Web Storefront',
        'Google Maps & WhatsApp Funnel',
      ],
      problemContext: [
        'Traditional neighborhood F&B outlets face relentless cash drawer leakage, unrecorded regular-customer credit (kasbon), unstable internet connectivity, and zero structured digital acquisition.',
        'Commercial off-the-shelf POS platforms either bloat the counter screen for non-technical operators or break completely during peak dinner rush Wi-Fi drops.',
      ],
      strategicActions: [
        {
          phase: 'Layer 01 · POS Core',
          title: 'Offline-First POS & Immutable Ledger',
          detail:
            'Engineered a high-speed tap-to-order counter app backed by an append-only immutable ledger separating cash drawer reconciliation from kasbon credit tabs with resilient 2-minute sync.',
        },
        {
          phase: 'Layer 02 · Storefront',
          title: 'Conversion Web Storefront & B2B Calculator',
          detail:
            'Built a fast mobile-first storefront featuring an interactive B2B "Jumat Berkah" bulk-box order calculator, WhatsApp instant checkout, and retention-driving secret menu unlocks.',
        },
        {
          phase: 'Layer 03 · Local SEO',
          title: 'Hyperlocal Google Maps Discovery Engine',
          detail:
            'Engineered QR-triggered patron review prompts and localized Google Business Profile optimization to convert street foot traffic into a compounding neighborhood search moat.',
        },
      ],
      impactMetrics: [
        { value: 'Zero-Leak', label: 'Immutable Cash & Kasbon Integrity' },
        { value: '2-Min Sync', label: 'Resilient Offline-First Counter POS' },
        { value: 'Full-Stack', label: 'Database Truth to Local Conversion' },
      ],
      deliverables: [
        'Offline-First Counter POS Application',
        'Append-Only Cash & Kasbon Reconciliation Engine',
        'B2B Jumat Berkah Interactive Web Storefront',
        'Hyperlocal Google Maps & WhatsApp Growth Loop',
      ],
      productPreviews: [
        {
          id: 'warkop-web',
          label: 'Web Storefront & B2B Calculator',
          caption:
            'Conversion-focused mobile & desktop web storefront featuring the B2B Jumat Berkah bulk order calculator, instant WhatsApp checkout, and secret menu retention hook.',
          imageUrl: MEDIA_ASSETS.warkopWebImg,
          replicaType: 'warkop-web',
        },
        {
          id: 'warkop-pos',
          label: 'Offline-First Counter POS',
          caption:
            'Operator-friendly counter POS with sub-3-second tap-to-pay flow, immutable cash/kasbon ledger separation, and resilient 2-minute background cloud sync.',
          imageUrl: MEDIA_ASSETS.warkopPosImg,
          replicaType: 'warkop-pos',
        },
      ],
      liveUrl: '',
      liveLabel: 'Launch Warkop PD 28 Live Demo',
      inquiryTopic: 'Product Architecture & Commercial Systems',
    },
    {
      id: 'grocemart-erp-prototype',
      indexLabel: 'CASE 05',
      title: 'GroceMart ERP — Multi-Branch Organic & Modern Grocery Retail ERP',
      shortSummary:
        'Full 8-module retail ERP prototype engineered for 6 organic grocery branches featuring FEFO batch/expiry control, multi-UOM inventory, QRIS telemetry, COA financials & BPJPH/BPOM compliance.',
      categories: ['Live Product Builds (ERP & POS)'],
      accent: 'emerald',
      badge: 'LIVE PROTOTYPE · 8 MODULES',
      visualPattern: 'grocemart-live',
      role: 'Principal Product Architect & ERP Designer',
      sector: 'Modern Organic & Grocery Retail',
      organization: 'GroceMart ERP Product Initiative',
      timeline: '8 Modules · 6-Branch Retail Architecture',
      techStack: [
        '8-Module Retail ERP',
        'FEFO Batch & Expiry Control',
        'Multi-UOM Carton-to-Unit',
        'QRIS & POS Telemetry',
        'BPJPH Halal & BPOM Compliance',
        'Automated COA Financials',
      ],
      problemContext: [
        'Scaling organic and modern grocery retailers (3–15 branches) bleed 3–7% margin annually through perishable spoilage, broken carton-to-gram unit conversions, untracked inter-branch transfers, and fragmented halal/BPOM certification records.',
        'Legacy ERPs demand heavy consultant fees and clumsy cashier screens, while lightweight cloud POS tools collapse once weighted-average COGS and multi-branch accounting are required.',
      ],
      strategicActions: [
        {
          phase: 'Core Operations',
          title: '8 Integrated Retail Modules Across 6 Branches',
          detail:
            'Architected Executive Command Dashboard, Counter POS + QRIS Telemetry, FEFO Inventory & Multi-UOM, Purchasing & Supplier Receiving, Inter-Branch Transfers, BPJPH/BPOM Regulatory Registry, COA Financials, and Role-Based Audit Logs.',
        },
        {
          phase: 'Shrinkage Control',
          title: 'Automated FEFO Expiry Alerts & Blind Shift Close',
          detail:
            'Embedded First-Expired-First-Out stock rotation flags with automatic markdown alerts 14/7/3 days before expiry, paired with blind cashier shift-close reconciliation.',
        },
        {
          phase: 'Executive UX',
          title: 'High-Contrast Dark Emerald Command Interface',
          detail:
            'Designed a zero-clutter dark-emerald command surface (#062C22 + #10B981 telemetry) giving founders instant visibility into daily GMV, branch margin, QRIS settlement, and regulatory readiness.',
        },
      ],
      impactMetrics: [
        { value: '8 Modules', label: 'End-to-End Retail ERP Architecture' },
        { value: '6 Branches', label: 'Real-Time Multi-Outlet Consolidation' },
        { value: 'FEFO + BPOM', label: 'Shrinkage & Halal/BPJPH Safeguards' },
      ],
      deliverables: [
        'Executive Multi-Branch Telemetry Dashboard',
        'Branch Access & Role-Based Security Portal',
        'FEFO Expiry & Multi-UOM Inventory Schema',
        'BPJPH Halal & BPOM Compliance Ledger',
      ],
      productPreviews: [
        {
          id: 'grocemart-dashboard',
          label: 'Executive Command Dashboard',
          caption:
            'Real-time 6-branch telemetry tracking consolidated daily sales, QRIS settlement velocity, FEFO expiry alerts, stock valuation, and BPJPH/BPOM compliance readiness.',
          imageUrl: MEDIA_ASSETS.grocemartDashboardImg,
          replicaType: 'grocemart-dashboard',
        },
        {
          id: 'grocemart-login',
          label: 'Branch Access & Role Portal',
          caption:
            'Multi-branch RBAC authentication gateway separating Holding CFO, Branch Managers, Purchasing Officers, and Shift Cashiers with immutable session auditing.',
          imageUrl: MEDIA_ASSETS.grocemartLoginImg,
          replicaType: 'grocemart-login',
        },
      ],
      liveUrl: '',
      liveLabel: 'Launch GroceMart ERP Prototype',
      inquiryTopic: 'Product Architecture & Commercial Systems',
    },
    {
      id: 'holding-financial-consolidation',
      indexLabel: 'CASE 06',
      title: 'Holding-Level Financial Consolidation & Oracle Apex / Odoo Architecture',
      shortSummary:
        'Harmonized multi-entity Chart of Accounts and automated inter-company closing workflows across holding subsidiaries, accelerating monthly financial consolidation by 48%.',
      categories: ['Enterprise ERP & Super App'],
      accent: 'cobalt',
      visualPattern: 'holding-finance',
      role: 'Solution Architect & Financial ERP Lead',
      sector: 'Multi-Entity Holding & Corporate Finance',
      organization: 'Multi-Subsidiary Enterprise Holding',
      timeline: '8 Months · Group-Wide Finance Rollout',
      techStack: [
        'Oracle Apex',
        'Odoo Financial Accounting',
        'Multi-Entity COA',
        'SQL Diagnostics',
        'Automated Inter-Company Journals',
      ],
      problemContext: [
        'Subsidiaries maintained incompatible Charts of Accounts and closed books manually in spreadsheets, delaying consolidated holding P&L and cash-flow statements until mid-next-month.',
        'Inter-company transfers and shared-service allocations generated recurring audit adjustments and manual reconciliation bottlenecks.',
      ],
      strategicActions: [
        {
          phase: 'Standardization',
          title: 'Group Chart of Accounts Harmonization',
          detail:
            'Co-designed a standardized parent-child COA mapping across subsidiaries without disrupting statutory local tax filings.',
        },
        {
          phase: 'Automation',
          title: 'Oracle Apex & Odoo Consolidation Pipeline',
          detail:
            'Built SQL-validated automated inter-company elimination rules and real-time trial balance integrity checks catching posting mismatches before period lock.',
        },
        {
          phase: 'Control',
          title: 'Executive Closing Calendar & Audit Trail',
          detail:
            'Established T+5 closing checklists with automated variance alerts and full drill-down from consolidated board reports to source vouchers.',
        },
      ],
      impactMetrics: [
        { value: '48% Faster', label: 'Holding Financial Consolidation Cycle' },
        { value: '100% Mapped', label: 'Unified Multi-Entity COA Structure' },
        { value: 'Audit-Ready', label: 'Automated Inter-Company Eliminations' },
      ],
      deliverables: [
        'Harmonized Group Chart of Accounts Blueprint',
        'Automated Inter-Company Elimination Rules',
        'SQL Data Integrity & Reconciliation Scripts',
        'C-Suite Consolidated P&L & Cashflow Views',
      ],
      inquiryTopic: 'ERP Turnaround & Solution Advisory',
    },
    {
      id: 'barcode-wms-supply-chain',
      indexLabel: 'CASE 07',
      title: 'Supply Chain Barcode WMS & Inventory Reengineering (99.2% Accuracy)',
      shortSummary:
        'Reengineered warehouse receiving, put-away, and picking via handheld Barcode WMS integrated with ERP inventory ledgers—lifting peak stock accuracy to 99.2%.',
      categories: ['Enterprise ERP & Super App'],
      accent: 'teal',
      visualPattern: 'barcode-wms',
      role: 'ERP Solution Architect & BPR Lead',
      sector: 'Supply Chain & Multi-Warehouse Distribution',
      organization: 'Regional Distribution & Logistics Enterprise',
      timeline: '6 Months · Multi-Warehouse Deployment',
      techStack: [
        'Odoo Inventory & Barcode WMS',
        'Business Process Reengineering',
        'Lot & Bin Tracking',
        'Cycle Counting',
        'Purchasing & Sales Integration',
      ],
      problemContext: [
        'Paper picking slips and delayed batch data entry caused frequent phantom inventory, wrong-SKU shipments, and painful multi-day annual warehouse shutdowns for stock opname.',
        'Sales representatives routinely promised stock that was physically damaged, reserved, or misplaced across warehouse aisles.',
      ],
      strategicActions: [
        {
          phase: 'BPR Floor Mapping',
          title: 'Bin-Level Topology & Barcode Labeling',
          detail:
            'Redesigned physical warehouse zones, bin coordinates, and standardized GS1/internal barcode labeling across inbound pallets and pick faces.',
        },
        {
          phase: 'System Execution',
          title: 'Real-Time Handheld Scan Workflows',
          detail:
            'Deployed scan-to-validate receiving, put-away, wave picking, and dispatch verification directly linked to Odoo stock moves and automated COGS valuation.',
        },
        {
          phase: 'Continuous Control',
          title: 'ABC Cycle Counting Protocol',
          detail:
            'Replaced disruptive annual shutdown counts with rolling ABC cycle counts focused on high-velocity and high-value SKUs.',
        },
      ],
      impactMetrics: [
        { value: '99.2%', label: 'Peak Physical-to-System Stock Accuracy' },
        { value: 'Zero Stop', label: 'Eliminated Multi-Day Stock Opname Halts' },
        { value: 'Real-Time', label: 'Scan-Validated Receiving & Dispatch' },
      ],
      deliverables: [
        'Warehouse Zone & Bin Topology Spec',
        'Handheld Barcode WMS Standard Operating Manual',
        'ABC Rolling Cycle Count Governance',
        'Real-Time Stock Valuation Reconciliation',
      ],
      inquiryTopic: 'ERP Turnaround & Solution Advisory',
    },
    {
      id: 'omnichannel-skincare-laundry',
      indexLabel: 'CASE 08',
      title: 'Omnichannel Skincare & Laundry Chain Synchronization (0% Oversell)',
      shortSummary:
        'Connected physical retail POS, marketplace storefronts, and WhatsApp order pipelines into one live inventory allocation ledger achieving 0% oversell.',
      categories: ['Enterprise ERP & Super App', 'Live Product Builds (ERP & POS)'],
      accent: 'coral',
      visualPattern: 'omnichannel-retail',
      role: 'Commercial Systems Strategist & Solution Architect',
      sector: 'Omnichannel Skincare & Service Laundry Retail',
      organization: 'Multi-Channel Consumer & Service Brands',
      timeline: '4 Months · Omnichannel Unification',
      techStack: [
        'Omnichannel Inventory Sync',
        'POS & Marketplace APIs',
        'WhatsApp Order Workflow',
        'BOM & Service Tracking',
        'Customer CRM',
      ],
      problemContext: [
        'High-velocity promotional drops on marketplaces clashed with walk-in outlet purchases and WhatsApp reseller orders—triggering chronic overselling, manual order cancellations, and marketplace penalty points.',
        'Service laundry branches lacked transparent order-stage status updates connecting intake POS tickets to production washing and customer pickup notifications.',
      ],
      strategicActions: [
        {
          phase: 'Inventory Spine',
          title: 'Single Source of Stock Allocation',
          detail:
            'Centralized real-time stock buffers and channel reservation rules so every POS sale, marketplace checkout, or WhatsApp invoice decremented unified inventory instantaneously.',
        },
        {
          phase: 'Service Pipeline',
          title: 'Ticket-to-Delivery Status Automation',
          detail:
            'Structured end-to-end laundry order stages (Received → Wash → QC → Ready) triggering automated WhatsApp pickup reminders that boosted repeat retention.',
        },
      ],
      impactMetrics: [
        { value: '0%', label: 'Peak Campaign Oversell Rate' },
        { value: 'Unified', label: 'POS + Marketplace + WhatsApp Ledger' },
        { value: 'Faster TAT', label: 'Automated Customer Status Updates' },
      ],
      deliverables: [
        'Omnichannel Buffer & Allocation Rules',
        'Marketplace-to-ERP Webhook Integration Spec',
        'Service Order Stage Tracking & WhatsApp Flows',
      ],
      inquiryTopic: 'Product Architecture & Commercial Systems',
    },
    {
      id: 'fleet-management-digitization',
      indexLabel: 'CASE 09',
      title: 'Operational Fleet Management System Digitization',
      shortSummary:
        'End-to-end systems analysis and agile optimization transforming manual WhatsApp fleet dispatch and paper maintenance logs into real-time operational tracking.',
      categories: ['Enterprise ERP & Super App'],
      accent: 'cobalt',
      visualPattern: 'fleet-ops',
      role: 'Systems Analyst & Agile Delivery Lead',
      sector: 'Logistics & Operational Fleet Management',
      organization: 'Lintang Utama Infotek',
      timeline: 'Oct 2025 – Present',
      techStack: [
        'Fleet Operations System',
        'Agile Systems Analysis',
        'Dispatch & Trip Telemetry',
        'Preventive Maintenance',
        'Cost-per-KM Ledger',
      ],
      problemContext: [
        'Operational fleet coordinators relied on scattered WhatsApp threads, handwritten trip sheets, and delayed fuel/workshop receipts—leaving leadership blind to live vehicle utilization and true cost per kilometer.',
        'Field dispatchers worked under intense time pressure where bulky enterprise UIs would immediately trigger workarounds.',
      ],
      strategicActions: [
        {
          phase: 'Discovery',
          title: 'End-to-End Dispatch & Workshop Mapping',
          detail:
            'Shadowed dispatchers, fleet mechanics, and finance controllers to model exact trip lifecycle events from assignment and gate-out to fuel verification and preventive service.',
        },
        {
          phase: 'Agile Sprints',
          title: 'Lean Digital Dispatch & Exception Alerts',
          detail:
            'Delivered streamlined real-time vehicle status boards, structured trip logs, and automated alerts for overdue maintenance and route cost anomalies.',
        },
      ],
      impactMetrics: [
        { value: 'Real-Time', label: 'Structured Live Fleet Tracking' },
        { value: 'End-to-End', label: 'Trip Dispatch to Cost-per-KM Traceability' },
        { value: 'Continuous', label: 'Agile Field-Validated Releases' },
      ],
      deliverables: [
        'Fleet Domain Process & Data Architecture',
        'Real-Time Dispatch & Maintenance Specifications',
        'Cost-Center Fuel & Utilization Reporting',
      ],
      inquiryTopic: 'ERP Turnaround & Solution Advisory',
    },
    {
      id: 'higher-education-erp',
      indexLabel: 'CASE 10',
      title: 'Higher Education Multi-Department ERP & ITIL Service Governance',
      shortSummary:
        'Modernized academic tuition billing, procurement approval matrices, and ITIL incident governance across university administrative units with structured audit traceability.',
      categories: ['Enterprise ERP & Super App'],
      accent: 'teal',
      visualPattern: 'higher-ed-erp',
      role: 'ERP Implementation Lead & ITIL Consultant',
      sector: 'Higher Education & Institutional Operations',
      organization: 'Higher Education Institution',
      timeline: '6 Months · Institutional Modernization',
      techStack: [
        'Odoo Education & Finance',
        'ITIL Service Governance',
        'Procurement Approval Matrix',
        'Tuition Reconciliation',
        'Python / SQL Audits',
      ],
      problemContext: [
        'Tuition fee reconciliation across thousands of students relied on manual bank statement matching, creating registration queues every semester.',
        'Departmental procurement requests lacked transparent budget checks and formal ITIL ticket escalation paths for administrative system issues.',
      ],
      strategicActions: [
        {
          phase: 'Finance & Billing',
          title: 'Automated Tuition & Virtual Account Reconciliation',
          detail:
            'Integrated structured student billing ledgers with automated bank payment matching and real-time receivables dashboards.',
        },
        {
          phase: 'Governance',
          title: 'Multi-Tier Procurement & ITIL Helpdesk',
          detail:
            'Configured budget-validated purchase approval chains and ITIL-aligned SLA incident/change workflows supported by SQL health checks.',
        },
      ],
      impactMetrics: [
        { value: 'Automated', label: 'Semester Tuition Reconciliation' },
        { value: 'ITIL-Aligned', label: 'Structured Incident & Change SLAs' },
        { value: 'Full Audit', label: 'Budget-Gated Procurement Approvals' },
      ],
      deliverables: [
        'Institutional Billing & Receivables Architecture',
        'Multi-Tier Budget Approval Matrix',
        'ITIL Audit & Support SLA Handbook',
      ],
      inquiryTopic: 'ERP Turnaround & Solution Advisory',
    },
    {
      id: 'indonesian-grocery-erp-blueprint',
      indexLabel: 'CASE 11',
      title: 'Indonesian Grocery ERP Market & Architecture Blueprint (2027 Research)',
      shortSummary:
        'Deep vertical product study benchmarking Odoo, Accurate & local POS ecosystems to solve multi-UOM carton-to-unit COGS, FEFO expiry control, and cashier leakage for Indonesian SMEs.',
      categories: ['Research & Editorial'],
      accent: 'amber',
      badge: 'STRATEGIC RESEARCH · 2027',
      visualPattern: 'grocery-blueprint',
      role: 'Principal Product Strategist & Market Researcher',
      sector: 'Indonesian SME Grocery & Minimarket Retail',
      organization: 'Independent Vertical Product Research',
      timeline: 'Strategic Research · 2027 Horizon',
      techStack: [
        'Competitive Matrix (Odoo / Accurate / Local POS)',
        'Multi-UOM COGS Modeling',
        'FEFO Batch Architecture',
        'BPJPH / BPOM Registry',
        'Anti-Leakage Shift Controls',
      ],
      problemContext: [
        'Indonesian independent groceries and regional minimarkets sit trapped between simplistic cashier apps (which corrupt inventory on carton breaks) and heavyweight ERPs priced beyond SME margins.',
        'Chronic margin leaks stem from three unsolved technical gaps: multi-UOM conversion (Carton → Pack → Unit), unmanaged batch expiry spoilage, and unverified shift-close cash variances.',
      ],
      strategicActions: [
        {
          phase: 'Market Study',
          title: 'Competitive Benchmark & Owner Field Interviews',
          detail:
            'Evaluated Odoo, Accurate, and domestic Indonesian POS platforms against ground-truth store owner interviews to isolate bloated enterprise features from high-ROI operational safeguards.',
        },
        {
          phase: 'Product Architecture',
          title: 'Lean Multi-UOM, FEFO & Blind Close Blueprint',
          detail:
            'Specified an atomic carton-break COGS engine, proactive FEFO expiry alerting, BPJPH/BPOM document linking, and blind shift-close cash variance locking—forming the blueprint behind GroceMart ERP.',
        },
      ],
      impactMetrics: [
        { value: 'Multi-UOM', label: 'Carton → Pack → Unit COGS Integrity' },
        { value: '4 Platforms', label: 'Odoo, Accurate & Local POS Matrix' },
        { value: '2027 Ready', label: 'Commercial & Product Go-To-Market Spec' },
      ],
      deliverables: [
        'Indonesian Grocery ERP Competitive Matrix',
        'Multi-UOM & FEFO Inventory Data Model',
        'Cashier Leakage Prevention Specification',
        'SME Commercial Tiering & Onboarding Playbook',
      ],
      competitiveMatrix: [
        {
          platform: 'Odoo Enterprise',
          multiUom: 'Strong (Complex Setup)',
          fefoExpiry: 'Requires Config',
          cashierControl: 'Moderate',
          smeFit: 'High TCO for 1–5 Stores',
        },
        {
          platform: 'Accurate Online',
          multiUom: 'Good Accounting Focus',
          fefoExpiry: 'Limited Floor UX',
          cashierControl: 'Basic POS Add-on',
          smeFit: 'Strong Finance, Weak POS',
        },
        {
          platform: 'Local Cloud POS',
          multiUom: 'Weak / Breaks COGS',
          fefoExpiry: 'Rarely Supported',
          cashierControl: 'Basic Shift Report',
          smeFit: 'Fast Start, Breaks at Scale',
        },
        {
          platform: 'GroceMart Blueprint',
          multiUom: 'Native Atomic UOM',
          fefoExpiry: 'Native FEFO + Alerts',
          cashierControl: 'Blind Close + Audit',
          smeFit: 'Purpose-Built 1–20 Branches',
        },
      ],
      inquiryTopic: 'Speaking & Editorial Collaboration',
    },
    {
      id: 'executive-storytelling-brs',
      indexLabel: 'CASE 12',
      title: 'Executive Storytelling, Journalism & Technical Persuasion (13K+ LinkedIn)',
      shortSummary:
        'Transforming S1 Communication, IDN Times journalism roots, and SEO discipline into bulletproof BRS documentation, C-Suite alignment decks, and an organic 13K+ LinkedIn audience.',
      categories: ['Research & Editorial'],
      accent: 'emerald',
      visualPattern: 'executive-editorial',
      role: 'Editorial Strategist & Executive Communicator',
      sector: 'Enterprise Advisory · Executive Writing · Thought Leadership',
      organization: 'IDN Times Roots → C-Suite Delivery & 13K+ LinkedIn Network',
      timeline: 'Ongoing Executive Practice',
      techStack: [
        'BRS Technical Authoring',
        'C-Suite Decision Decks',
        'Journalistic Discovery',
        'Hyperlocal & Content SEO',
        'Change Communication',
      ],
      problemContext: [
        'Enterprise technology programs rarely stall from lack of engineering skill—they derail when executives, frontline operators, and developers read the same scope document with three incompatible mental models.',
        'Technical leaders often struggle to communicate operational trade-offs clearly without drowning business owners in jargon.',
      ],
      strategicActions: [
        {
          phase: 'Enterprise Artifacts',
          title: 'Journalistic Interrogation Applied to BRS',
          detail:
            'Applied investigative reporting habits (evidence first, edge-case probing, zero ambiguity) to craft BRS specs and board escalation decks that turn stalled debates into clear executive sign-offs.',
        },
        {
          phase: 'Public Authority',
          title: 'Organic 13K+ LinkedIn Editorial Engine',
          detail:
            'Published unvarnished field breakdowns of ERP rescues, adoption psychology, and retail architecture—building high-trust inbound visibility among founders, CTOs, and enterprise leaders.',
        },
      ],
      impactMetrics: [
        { value: '13K+', label: 'Organic LinkedIn Executive Network' },
        { value: 'Zero-Jargon', label: 'Decision-Ready BRS & Board Decks' },
        { value: 'High Trust', label: 'Bridging Engineering & C-Suite Goals' },
      ],
      deliverables: [
        'Executive BRS Documentation Standard',
        'C-Suite Turnaround Escalation Decks',
        'Long-Form LinkedIn Systems Essays',
        'Operator Change-Adoption Communication Kits',
      ],
      inquiryTopic: 'Speaking & Editorial Collaboration',
    },
  ] as CaseStudy[],

  methodology: [
    {
      number: '01',
      title: 'Diagnose',
      subtitle: 'Floor Audit & Friction Mapping',
      description:
        'Shadow actual operators on the floor—separating boardroom assumptions from real operational bottlenecks, shadow spreadsheets, and hidden compliance gaps.',
      accent: 'cobalt',
    },
    {
      number: '02',
      title: 'Triage',
      subtitle: 'Compliance Shielding & BRS Lock',
      description:
        'Neutralize acute exposure first (Satu Sehat, Bea Cukai, BPOM, inventory leakage) and lock unambiguous Business Requirement Specifications before build.',
      accent: 'coral',
    },
    {
      number: '03',
      title: 'Architect',
      subtitle: 'Lean Data & Workflow Design',
      description:
        'Design clean multi-UOM, COA, API, or offline-first POS architectures—stripping feature bloat so the system mirrors how value actually moves.',
      accent: 'teal',
    },
    {
      number: '04',
      title: 'Integrate',
      subtitle: 'Middle-Ground Phased Cutover',
      description:
        'Execute disciplined partial-to-full go-lives and parallel runs that protect live daily revenue operations with zero operational downtime.',
      accent: 'amber',
    },
    {
      number: '05',
      title: 'Adopt & Grow',
      subtitle: 'Change Management & Commercial Scale',
      description:
        'Anchor daily operator adoption through super-user playbooks and executive KPIs that connect clean operational truth directly to commercial growth.',
      accent: 'emerald',
    },
  ] as ProcessStep[],

  credentials: [
    {
      title: 'Odoo 17 Functional Certification',
      issuer: 'Odoo S.A.',
      credentialId: '0000984442',
      verifiedLabel: 'Official Certified Consultant',
      accent: 'cobalt',
    },
    {
      title: 'Microsoft AI Product Manager',
      issuer: 'Microsoft / Coursera Professional Certificate',
      credentialId: 'DQC0W18BCTKS',
      verifiedLabel: 'AI Product Strategy',
      accent: 'emerald',
    },
  ] as CredentialItem[],

  education: [
    {
      institution: 'Universitas Terbuka (UT)',
      programs: ['Bachelor of Communication (S1 Ilmu Komunikasi)'],
      focus: 'Strategic communication, investigative clarity, journalism & organizational persuasion',
    },
    {
      institution: 'University of London',
      programs: ['Corporate Strategy', 'Business & Marketing Strategies'],
      focus: 'Competitive positioning, market economics & commercial growth architecture',
    },
    {
      institution: 'Harvard Business Review',
      programs: ['Business Savvy'],
      focus: 'Executive judgment, financial fluency & C-Suite stakeholder alignment',
    },
    {
      institution: 'Copenhagen Business School',
      programs: ['Strategic Management & Innovation'],
      focus: 'Business model transformation & disciplined innovation execution',
    },
  ] as EducationItem[],

  articles: [
    {
      id: 'erp-user-adoption',
      title: 'Why 70% of ERP Projects Die at User Adoption',
      category: 'ERP Governance',
      accent: 'cobalt',
      readTime: '5 min read',
      publishedLabel: 'Executive Essay · LinkedIn',
      excerpt:
        'Code rarely kills an ERP rollout. What kills it is forcing front-line teams to absorb three extra clicks per transaction without removing their real operational friction.',
      keyTakeaways: [
        'Shadow spreadsheets are diagnostic proof that the ERP workflow ignores floor-level latency constraints.',
        'A bulletproof BRS protects both the client and engineering team from late-stage scope inflation and blame loops.',
        'Sustainable adoption requires training department super-users four weeks before go-live, never two days after.',
      ],
      bodyParagraphs: [
        'Walk into almost any stalled enterprise ERP deployment and you will hear the same autopsy from leadership: "The vendor missed requirements," or "Our staff refuses to adapt." Look closer on the warehouse or clinic floor, and a far sharper truth emerges.',
        'Most implementations optimize for reporting elegance in the boardroom while quietly doubling friction for the pharmacist, warehouse clerk, or cashier entering data 200 times a day. When an ERP makes a high-frequency task slower without removing end-of-month pain, human ingenuity immediately routes around it via WhatsApp and Excel.',
        'Turning adoption around starts before a single module is configured. Discovery happens shoulder-to-shoulder with operators—mapping the exact exceptions that break happy-path diagrams. Translating those realities into plain-language Business Requirement Specifications (BRS) ensures every trade-off is explicitly signed off.',
        'When frontline staff experience the ERP as operational relief rather than bureaucratic policing, adoption stops being an HR enforcement battle and becomes daily habit.',
      ],
      linkedinUrl: 'https://www.linkedin.com/in/mochammadnoersuhasbi',
    },
    {
      id: 'middle-ground-strategy',
      title: 'The Middle Ground Strategy: Rescuing a 1-Year Stalled Clinic ERP in 5 Months',
      category: 'Turnaround Playbook',
      accent: 'teal',
      readTime: '6 min read',
      publishedLabel: 'Case Essay · LinkedIn',
      excerpt:
        'When an international plastic surgery clinic is operating live without Satu Sehat & Bea Cukai compliance after a year of ERP deadlock, perfection is your biggest liability.',
      keyTakeaways: [
        'Abandon the all-or-nothing cutover whenever regulatory exposure (Satu Sehat, Bea Cukai) is actively compounding.',
        'Dedicate the opening analysis phase strictly to forensic scope clarity and data hygiene—never rushing broken configs into production.',
        'A disciplined Middle Ground partial go-live shields regulatory compliance immediately and rebuilds executive trust for full integration.',
      ],
      bodyParagraphs: [
        'Stepping into a high-profile plastic surgery clinic in BSD hosting visiting South Korean specialists, the operational stakes were immediate: the prior ERP had been deadlocked for over a year, used for only four months before switching platforms, and live clinic operations could not pause for a risky cutover.',
        'Traditional project management instincts push leaders into two bad traps: either delay launch another six months chasing 100% feature parity, or force a chaotic overnight switch that halts patient intake and triggers clinical revolt.',
        'Instead, we executed the Middle Ground Strategy. Three months of disciplined forensic analysis and clinical BPR aligned admins, nurses, pharmacists, and finance on exact patient-to-ledger truth. Then two months of intensive phased remediation launched regulatory shielding first (Satu Sehat EMR & Bea Cukai compliance) before completing end-to-end integration with zero operational downtime.',
      ],
      linkedinUrl: 'https://www.linkedin.com/in/mochammadnoersuhasbi',
    },
    {
      id: 'warmindo-grocemart-architecture',
      title: 'From Warmindo POS to Multi-Branch Grocery ERP: Lessons in Real-World Architecture',
      category: 'Product & Retail',
      accent: 'coral',
      readTime: '5 min read',
      publishedLabel: 'Field Lab Notes · LinkedIn',
      excerpt:
        'Strip away corporate IT helpdesks and you learn what resilient product architecture truly demands: offline-first truth, atomic multi-UOM ledgers, FEFO discipline, and zero-leakage shift closes.',
      keyTakeaways: [
        'If your counter POS freezes when Wi-Fi drops at peak dinner rush, your architecture failed its primary SLA.',
        'Immutable cash/kasbon ledgers and blind shift-close reconciliation solve retail shrinkage far better than complex permission trees.',
        'Backend ERP precision unlocks its highest ROI when paired directly with frontline conversion—QRIS telemetry, B2B calculators, and hyperlocal Maps funnels.',
      ],
      bodyParagraphs: [
        'Enterprise architects rarely feel the immediate sting of their own abstractions. Running Warkop PD 28 as a live operating lab—and extending those insights into the 8-module GroceMart ERP prototype—stripped away every cushion of corporate theory.',
        'At a busy neighborhood counter or an organic grocery branch managing perishable batches, every extra tap slows checkout and every broken carton-to-gram conversion silently distorts COGS. Building an offline-first POS with immutable cash/kasbon tracking alongside a multi-branch FEFO and BPJPH/BPOM retail ERP proved that simplicity at the counter and rigor in the ledger are not opposites.',
        'Those exact architectural principles scale directly back into enterprise turnarounds: respect frontline latency, guard financial truth at the data layer, and connect operations directly to commercial revenue.',
      ],
      linkedinUrl: 'https://www.linkedin.com/in/mochammadnoersuhasbi',
    },
  ] as EditorialArticle[],

  cv: {
    executiveSummary:
      'Senior IT Project Manager, Solution Architect & Certified Odoo 17 Functional Consultant with 5+ years of end-to-end multi-industry leadership. Proven track record rescuing deadlocked enterprise ERPs (5-month medical clinic turnaround to 100% Satu Sehat & Bea Cukai compliance), consolidating 8+ consumer brands into a 60K–150K user Super App (+35% cross-selling), delivering 7+1 enterprise ERP rollouts, achieving 99.2% Barcode WMS inventory accuracy, and cutting holding financial consolidation time by 48%.',
    experience: [
      {
        period: 'Oct 2025 – Present',
        role: 'Systems Analyst & Operational Fleet Digitization Lead',
        organization: 'Lintang Utama Infotek',
        location: 'Jakarta, Indonesia',
        summary:
          'Leading end-to-end systems analysis and agile optimization for operational fleet management digitization.',
        highlights: [
          'Digitized manual fleet dispatch, trip reporting, and workshop maintenance logs into structured real-time operational tracking.',
          'Connected operational trip telemetry directly to vehicle cost-per-km financial accountability.',
        ],
      },
      {
        period: '2.5-Year Fast-Track Tenure',
        role: 'Lead ERP Specialist & Senior IT Project Manager',
        organization: 'Lintang Utama Infotek',
        location: 'Jakarta & Greater BSD, Indonesia',
        summary:
          'Delivered 7 full-cycle enterprise ERP implementations and 1 critical medical ERP turnaround rescue across Healthcare, Supply Chain, Education, and F&B for 150+ daily concurrent operators.',
        highlights: [
          'Rescued a 1+ year deadlocked BSD plastic surgery clinic ERP in 5 months (3m analysis + 2m remediation) achieving 100% Satu Sehat & Bea Cukai compliance with zero downtime.',
          'Standardized bulletproof BRS authoring, Hybrid Waterfall-Agile PMO governance, Barcode WMS (99.2% peak accuracy), and holding financial consolidation (-48% close cycle).',
        ],
      },
      {
        period: 'Multi-Brand Digital Program',
        role: 'Solution Architect & Commercial Systems Strategist',
        organization: 'Enterprise Holding & Omnichannel Retail Programs',
        location: 'Indonesia',
        summary:
          'Architected multi-brand Super App consolidation (8+ brands, 60K–150K active users) and omnichannel skincare/laundry synchronization (0% oversell).',
        highlights: [
          'Lifted multi-brand cross-selling by +35% through unified loyalty CRM and real-time RESTful/WebSocket API integration.',
          'Eliminated peak-campaign oversell across physical POS, marketplaces, and WhatsApp order pipelines.',
        ],
      },
      {
        period: 'Live Product Labs & Strategic Research',
        role: 'Principal Product Architect',
        organization: 'GroceMart ERP Prototype & Warkop PD 28 Commerce OS',
        location: 'Indonesia',
        summary:
          'Engineered an 8-module multi-branch organic grocery ERP prototype (6 branches, FEFO, BPJPH/BPOM, COA, QRIS) and a live offline-first F&B POS + local SEO growth engine.',
        highlights: [
          'Authored the 2027 Indonesian Grocery ERP Market & Architecture Blueprint benchmarking Odoo, Accurate, and local POS vendors.',
        ],
      },
      {
        period: 'Editorial & Communication Foundation',
        role: 'Journalist, SEO Strategist & Executive Writer',
        organization: 'IDN Times Roots & LinkedIn Executive Desk (13K+)',
        location: 'Indonesia',
        summary:
          'Combined S1 Communication (Universitas Terbuka) and journalism roots into enterprise BRS clarity, C-Suite alignment decks, and a 13K+ organic LinkedIn professional audience.',
        highlights: [
          'Bridges technical engineering teams, frontline staff, and C-Suite decision-makers with zero-jargon precision.',
        ],
      },
    ] as CareerEntry[],
    coreCompetencies: [
      'Odoo 17 Functional Architecture',
      'ERP Crisis Turnaround & Triage',
      'Satu Sehat EMR & Bea Cukai Compliance',
      'Super App & RESTful/WebSocket APIs',
      'Multi-Branch Retail ERP (FEFO, Multi-UOM, BPJPH/BPOM)',
      'Oracle Apex & Holding Financial Consolidation',
      'Barcode WMS & Business Process Reengineering',
      'Offline-First POS & Immutable Ledgers',
      'ITIL Audit & Python/SQL Diagnostics',
      'Hybrid Waterfall-Agile PMO & Bulletproof BRS',
      'Omnichannel Sync & Hyperlocal Growth SEO',
    ],
  },

  contact: {
    headline: 'Looking for a Turnaround Lead, Solution Architect, or Commercial Systems Strategist?',
    subtext:
      'Available for senior enterprise leadership mandates, high-stakes ERP turnarounds, multi-branch retail/POS product architecture, and executive advisory engagements.',
    topics: [
      'Full-Time Senior Leadership Role',
      'ERP Turnaround & Solution Advisory',
      'Product Architecture & Commercial Systems',
      'Speaking & Editorial Collaboration',
    ] as InquiryTopic[],
  },
} as const;
