export type CaseStudyCategory =
  | 'All'
  | 'Enterprise Delivery'
  | 'Live Lab & Prototypes'
  | 'Blueprints & Editorial';

export type PortfolioTier = 'tier1' | 'tier2' | 'tier3';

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
  tier: PortfolioTier;
  categories: Exclude<CaseStudyCategory, 'All'>[];
  accent: AccentDomain;
  badge: string;
  isBlueprint?: boolean;
  simulatedDatasetNotice?: string;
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
  | 'Full-Time ERP Leadership Role'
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
    fullName: 'Noer Suhasbi',
    wordmark: 'Noer Suhasbi',
    roleTitle: 'ERP Project Manager, Solution Architect & Commercial Systems Strategist',
    availability: 'Available for ERP Leadership & Advisory',
    location: 'Jakarta, Indonesia',
    email: 'noersuhasbi@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/noersuhasbi/',
    linkedinDisplay: 'linkedin.com/in/noersuhasbi',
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
    eyebrow: 'ERP Delivery, Systems Architecture & Commercial Advisory',
    headlineLeading: 'Rescuing Complex Systems. Engineering ',
    headlineHighlight: 'Commercial Growth.',
    subheadline:
      'IT Project Manager, Solution Architect, and Certified Odoo 17 Functional Consultant with 5+ years spanning commercial strategy, technical persuasion, and enterprise ERP delivery. Combining hands-on multi-brand retail, healthcare, and F&B systems architecture with enterprise pre-sales execution to turn stalled initiatives into measurable operational scale.',
    primaryCta: 'Explore 12 Case Studies',
    secondaryCta: 'Executive Profile & Credentials',
    proofPills: [
      {
        id: 'medical-erp-turnaround',
        accent: 'cobalt' as AccentDomain,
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
        accent: 'teal' as AccentDomain,
        title: 'GroceMart ERP Prototype',
        detail: '8 Modules · 6 Branches · FEFO & BPJPH/BPOM',
      },
      {
        id: 'warkop-pd-28-commerce-os',
        accent: 'teal' as AccentDomain,
        title: 'Warkop PD 28 Live Lab',
        detail: 'Offline-First POS + Local Growth Engine',
      },
    ],
  },

  trustStrip: [
    'Odoo 17 Functional Certified',
    'Microsoft AI Product Manager',
    'University of London (Corporate Strategy)',
    'Copenhagen Business School (Strategic Management)',
    'Harvard Business Review / School',
    'B.A. Candidate in Communication Studies (UT)',
    '13K+ LinkedIn Network',
  ],

  kpis: [
    {
      value: '5+ Yrs',
      label: 'Commercial Strategy & ERP Delivery',
      sublabel: 'Multi-Industry Systems & Commercial Lead',
      accent: 'cobalt',
    },
    {
      value: '7',
      label: 'Full-Cycle ERP Deliveries',
      sublabel: 'Multi-Sector Rollouts, Super Apps & Critical Rescues',
      accent: 'cobalt',
    },
    {
      value: 'IDR 3B–5B',
      label: 'Qualified Enterprise Pipeline',
      sublabel: '15–20 Monthly Discovery & Solution Meetings',
      accent: 'cobalt',
    },
    {
      value: '100%',
      label: 'Regulatory & Audit Compliance',
      sublabel: 'Satu Sehat, Bea Cukai & Enterprise IT Governance',
      accent: 'cobalt',
    },
    {
      value: '13K+',
      label: 'LinkedIn & 6.5K+ Biz Network',
      sublabel: 'Executive Thought Leadership & Community Reach',
      accent: 'cobalt',
    },
  ] as KpiMetric[],

  about: {
    eyebrow: 'The Unified Archetype',
    headline:
      "Systems don't fail because of code. They fail when business logic, people, and clarity break down.",
    intro:
      'Combining Communication Studies (Universitas Terbuka), 5+ years of hands-on Enterprise ERP delivery, and deep roots in commercial strategy & technical persuasion forges a grounded end-to-end operator who can diagnose a database schema in the morning and align a boardroom by afternoon.',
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
        accent: 'cobalt' as AccentDomain,
        title: 'Commercial & Marketing Strategy',
        description:
          'Connecting backend ledgers to frontline revenue—multi-brand cross-selling (+35%), omnichannel sync architecture, hyperlocal Google Maps & WhatsApp conversion funnels, and high-converting B2B/B2C storefront architecture.',
      },
      {
        number: '03',
        accent: 'cobalt' as AccentDomain,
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
        'Hybrid Waterfall & Agile Delivery Governance',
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
      accent: 'cobalt',
      subtitle: 'Full-Stack Enterprise & Retail Systems',
      items: [
        'Odoo 17 ERP (EMR, Inventory, Manufacturing/BOM, POS, Purchase, Sales, Financials)',
        'Oracle Apex, Super App & API Architecture & Systems Integration',
        'Multi-Branch Retail ERP (FEFO, Multi-UOM, QRIS Telemetry)',
        'Offline-First POS & Immutable Financial Ledgers',
        'ITIL Audit, Python/SQL Diagnostics & AI Product Management',
      ],
    },
    {
      id: 'domains-growth',
      number: '03',
      title: 'Industry Domains & Commercial Growth',
      accent: 'cobalt',
      subtitle: 'Vertical Mastery & Frontline Revenue',
      items: [
        'Healthcare & Specialized Clinics (EMR, Satu Sehat, Bea Cukai)',
        'Modern Organic & Grocery Retail (BPJPH/BPOM, FEFO Shrinkage Control)',
        'Supply Chain, Logistics & Barcode WMS',
        'F&B Chains, Micro-Retail POS, Omnichannel Skincare & Laundry',
        'Higher Education ERP, Hyperlocal SEO & Conversion Copywriting',
      ],
    },
  ] as CompetencyColumn[],

  commercialEdge: {
    eyebrow: 'Commercial Differentiator',
    title: 'Commercial Pre-Sales & Stakeholder Strategy',
    subtitle:
      'Complementing core IT Project Management and Solution Architecture with understated, verifiable enterprise pipeline origination and C-level persuasion.',
    pillars: [
      {
        title: 'Enterprise Pipeline & Discovery Execution',
        highlight: 'IDR 3B–5B Pipeline',
        description:
          'Originated an estimated IDR 3B–5B qualified gross enterprise pipeline across 18 months spanning multi-entity HRIS (up to IDR 1.5B scope), manufacturing ERP (IDR 500M scope), commercial infrastructure, promotional enterprise systems, insurance, and tier-1 automotive workflows.',
      },
      {
        title: 'High-Cadence B2B Engagement',
        highlight: '15–20 Meetings / Mo',
        description:
          'Sourced 100+ raw B2B prospects in 3–5 months, sustaining 15–20 discovery & solution-pitching meetings per month (4–6 weekly, online & onsite) directly with founders, procurement heads, and operational directors.',
      },
      {
        title: 'Executive Persuasion & Cross-Industry Reach',
        highlight: '6.5K+ Biz · 13K+ LinkedIn',
        description:
          'Backed by 6,500+ Jakarta cross-functional business community reach (Sales & Marketing, Procurement, HR, Business Owners), 13,000+ LinkedIn executive network, 1,000+ published articles (271K+ organic views), and technical SEO audits (Screaming Frog / PageSpeed).',
      },
    ],
  },

  caseCategories: [
    'All',
    'Enterprise Delivery',
    'Live Lab & Prototypes',
    'Blueprints & Editorial',
  ] as CaseStudyCategory[],

  /**
   * Strictly ordered:
   * Tier 1 (Enterprise Delivery) -> Tier 2 (Live Lab & Prototypes) -> Tier 3 (Blueprints & Editorial)
   */
  caseStudies: [
    // ================= TIER 1: ENTERPRISE DELIVERY =================
    {
      id: 'medical-erp-turnaround',
      indexLabel: 'Case 01',
      title: 'Medical Enterprise ERP Turnaround in 5 Months (BSD Plastic Surgery Clinic Ecosystem)',
      shortSummary:
        'Rescued a 1+ year deadlocked international plastic surgery clinic ERP in BSD to 100% Satu Sehat EMR & Bea Cukai compliance with zero operational downtime via Partial Go-Live.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
      visualPattern: 'medical-rescue',
      role: 'IT Project Manager & Delivery Lead',
      sector: 'Healthcare & Specialized Clinics',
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
        { value: '5 Months', label: '3m Audit + 2m Rescue' },
        { value: '100%', label: 'Satu Sehat & Bea Cukai' },
        { value: '0 Hours', label: 'Operational Downtime' },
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
      id: 'multi-sector-erp-scale',
      indexLabel: 'Case 02',
      title: 'Scaling 7+1 Multi-Sector Enterprise ERP Implementations (Fast-Track Lead)',
      shortSummary:
        'Delivered 7 enterprise ERP deployments and 1 critical reimplementation rescue over 2.5 years for 150+ daily concurrent operators across Supply Chain, Education & F&B.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
      visualPattern: 'multi-sector-erp',
      role: 'Lead ERP Specialist & IT Project Manager',
      sector: 'Supply Chain · Education · F&B',
      organization: 'Multi-Sector ERP Consulting Practice',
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
        { value: '7 + 1', label: 'Rollouts + Rescue' },
        { value: '150+', label: 'Concurrent Operators' },
        { value: '3+ Sectors', label: 'Cross-Industry Scale' },
      ],
      deliverables: [
        'Reusable Enterprise BRS Framework',
        'Hybrid Waterfall-Agile PMO Playbook',
        'Cross-Sector Odoo Functional Blueprints',
        'Super-User UAT & Hypercare Scorecards',
      ],
      inquiryTopic: 'Full-Time ERP Leadership Role',
    },
    {
      id: 'super-app-consolidation',
      indexLabel: 'Case 03',
      title: 'Regional Super App & Enterprise ERP Integration (8+ Brands · 60K–150K Users)',
      shortSummary:
        'Consolidated 8+ fragmented consumer brands into a unified Super App loyalty and commerce backbone with Oracle Apex & custom ERP, driving +35% cross-brand conversion across 60K–150K active users.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
      visualPattern: 'super-app',
      role: 'Solution Architect & Digital Ecosystem PM',
      sector: 'Multi-Brand Consumer & Retail Holding',
      organization: 'Multi-Brand Retail & Hospitality Group',
      timeline: '12 Months · Multi-Release Program',
      techStack: [
        'Super App Architecture',
        'Oracle Apex & Custom ERP',
        'API Architecture & Integration',
        'Unified Loyalty CRM',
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
            'Architected a single SSO customer profile and real-time API integration layer synchronizing order events, tier balances, and promo eligibility between mobile endpoints and ERP back-offices.',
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
        { value: '60K–150K', label: 'Active Users' },
        { value: '8+ Brands', label: 'Unified Ecosystem' },
        { value: '+35%', label: 'Cross-Selling Lift' },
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
      id: 'holding-financial-consolidation',
      indexLabel: 'Case 04',
      title: 'Holding-Level Financial Consolidation & Oracle Apex / Odoo Architecture',
      shortSummary:
        'Harmonized multi-entity Chart of Accounts and automated inter-company closing workflows across holding subsidiaries, accelerating monthly financial consolidation by 48%.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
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
        { value: '-48%', label: 'Faster Close Cycle' },
        { value: '100%', label: 'Multi-Entity COA Mapped' },
        { value: 'Audit-Ready', label: 'Elimination Rules' },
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
      indexLabel: 'Case 05',
      title: 'Supply Chain Barcode WMS & Real-Time Inventory Reengineering',
      shortSummary:
        'Reengineered warehouse receiving, put-away, and picking via handheld Barcode WMS integrated with ERP inventory ledgers—eliminating critical stock discrepancies via unified scan-to-ledger sync.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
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
        { value: 'Real-Time', label: 'Stock Control Sync' },
        { value: 'Zero Stop', label: 'No Annual Halt' },
        { value: 'Scan-First', label: 'Eliminated Stockouts' },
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
      id: 'fleet-management-digitization',
      indexLabel: 'Case 06',
      title: 'Operational Fleet Management System Digitization',
      shortSummary:
        'End-to-end systems analysis and agile optimization transforming manual WhatsApp fleet dispatch and paper maintenance logs into real-time operational tracking.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
      visualPattern: 'fleet-ops',
      role: 'Systems Analyst & Agile Delivery Lead',
      sector: 'Logistics & Operational Fleet Management',
      organization: 'Enterprise ERP Delivery Practice',
      timeline: 'Systems Analysis Mandate',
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
        { value: 'Real-Time', label: 'Fleet Tracking' },
        { value: 'End-to-End', label: 'Cost-per-KM Ledger' },
        { value: 'Continuous', label: 'Agile Releases' },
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
      indexLabel: 'Case 07',
      title: 'Higher Education Multi-Department ERP & ITIL Service Governance',
      shortSummary:
        'Modernized academic tuition billing, procurement approval matrices, and ITIL incident governance across university administrative units with structured audit traceability.',
      tier: 'tier1',
      categories: ['Enterprise Delivery'],
      accent: 'cobalt',
      badge: 'Enterprise Delivery',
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
        { value: 'Automated', label: 'Tuition Reconciliation' },
        { value: 'ITIL-Aligned', label: 'Service SLAs' },
        { value: 'Full Audit', label: 'Budget Approvals' },
      ],
      deliverables: [
        'Institutional Billing & Receivables Architecture',
        'Multi-Tier Budget Approval Matrix',
        'ITIL Audit & Support SLA Handbook',
      ],
      inquiryTopic: 'ERP Turnaround & Solution Advisory',
    },

    // ================= TIER 2: LIVE LAB & PROTOTYPES =================
    {
      id: 'warkop-pd-28-commerce-os',
      indexLabel: 'Case 08',
      title: 'Warkop PD 28 — Micro-Enterprise Commerce OS & Local Growth Engine',
      shortSummary:
        'Self-initiated live F&B field lab uniting an offline-first POS (MODE DEMO AKTIF) with immutable cash/kasbon ledgers, live HPP & Laba Kotor calculation, B2B Jumat Berkah, Porsi Gantung, and Google Maps review funnel.',
      tier: 'tier2',
      categories: ['Live Lab & Prototypes'],
      accent: 'teal',
      badge: 'Live Field Lab · Self-Initiated Build',
      visualPattern: 'warkop-live',
      role: 'Product Architect & Commercial Strategist',
      sector: 'Micro-Enterprise F&B & Local Retail',
      organization: 'Warkop PD 28 (Self-Initiated Live Field Lab)',
      timeline: 'Live Field Lab · Interactive Demo Active',
      techStack: [
        'Offline-First POS (MODE DEMO AKTIF)',
        'Immutable Cash & Kasbon Ledger',
        'Live HPP & Laba Kotor Engine',
        'B2B Jumat Berkah & Porsi Gantung',
        'Google Maps (g.page/r/.../review) Funnel',
      ],
      problemContext: [
        'Traditional neighborhood F&B outlets face relentless cash drawer leakage, unrecorded regular-customer credit (kasbon), unstable internet connectivity, and zero structured digital acquisition.',
        'Commercial off-the-shelf POS platforms either bloat the counter screen for non-technical operators or break completely during peak rush Wi-Fi drops.',
      ],
      strategicActions: [
        {
          phase: 'Layer 01 · POS Core',
          title: 'Offline-First POS, Immutable Ledger & Live HPP',
          detail:
            'Built an operator-friendly counter POS running in MODE DEMO AKTIF with an append-only immutable ledger separating cash drawer reconciliation from kasbon tabs, real-time HPP & Laba Kotor calculation, and resilient 2-minute sync.',
        },
        {
          phase: 'Layer 02 · Storefront',
          title: 'B2B Jumat Berkah Calculator & Porsi Gantung',
          detail:
            'Engineered a mobile-first web storefront featuring an interactive B2B "Jumat Berkah" bulk-box order calculator, community "Porsi Gantung" meal-sharing flow, WhatsApp instant checkout, and secret menu unlocks.',
        },
        {
          phase: 'Layer 03 · Local SEO',
          title: 'Google Maps Review Loop (g.page/r/.../review)',
          detail:
            'Integrated direct QR-triggered patron prompts routing satisfied diners straight to the verified Google Maps g.page/r/.../review funnel to compound neighborhood discovery.',
        },
      ],
      impactMetrics: [
        { value: 'Immutable', label: 'Cash & Kasbon Ledger' },
        { value: 'Live HPP', label: 'Laba Kotor Engine' },
        { value: '2-Min Sync', label: 'Offline-First POS' },
      ],
      deliverables: [
        'Offline-First Counter POS (MODE DEMO AKTIF)',
        'Append-Only Cash, Kasbon & Live HPP Ledger',
        'B2B Jumat Berkah & Porsi Gantung Web Storefront',
        'Google Maps g.page/r/.../review QR Growth Funnel',
      ],
      productPreviews: [
        {
          id: 'warkop-web',
          label: 'Web Storefront & B2B Calculator',
          caption:
            'Conversion-focused mobile & desktop web storefront featuring the B2B Jumat Berkah bulk order calculator, Porsi Gantung meal-sharing flow, instant WhatsApp checkout, and Google Maps review funnel.',
          imageUrl: MEDIA_ASSETS.warkopWebImg,
          replicaType: 'warkop-web',
        },
        {
          id: 'warkop-pos',
          label: 'Offline-First Counter POS',
          caption:
            'Counter POS running MODE DEMO AKTIF with sub-3-second tap-to-pay flow, immutable cash/kasbon ledger separation, live HPP & Laba Kotor calculation, and 2-minute background sync.',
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
      indexLabel: 'Case 09',
      title: 'GroceMart ERP (Multi-Branch Retail Prototype)',
      shortSummary:
        'Full 8-module retail ERP working prototype engineered for 6 organic grocery branches featuring FEFO batch/expiry control, multi-UOM inventory, QRIS telemetry, COA financials & BPJPH/BPOM ≤30d compliance radar.',
      tier: 'tier2',
      categories: ['Live Lab & Prototypes'],
      accent: 'teal',
      badge: 'ERP Blueprint & Working Prototype',
      simulatedDatasetNotice:
        'Simulated Multi-Branch Retail Environment — Operational figures, 6-branch revenue, and QRIS/FEFO telemetry in this interactive prototype are simulated to demonstrate end-to-end Indonesian Grocery ERP architecture.',
      visualPattern: 'grocemart-live',
      role: 'Principal Product Architect & ERP Designer',
      sector: 'Modern Organic & Grocery Retail',
      organization: 'Simulated Multi-Branch Retail Environment',
      timeline: '8 Modules · 6-Branch Retail Architecture',
      techStack: [
        '8-Module Retail ERP',
        'FEFO Batch & Expiry Control',
        'Multi-UOM Carton-to-Unit',
        'QRIS & POS Telemetry',
        'BPJPH Halal & BPOM ≤30d Radar',
        'Automated COA Financials',
      ],
      problemContext: [
        'Scaling organic and modern grocery retailers (3–15 branches) bleed margin annually through perishable spoilage, broken carton-to-gram unit conversions, untracked inter-branch transfers, and fragmented halal/BPOM certification records.',
        'Legacy ERPs demand heavy consultant fees and clumsy cashier screens, while lightweight cloud POS tools collapse once weighted-average COGS and multi-branch accounting are required.',
      ],
      strategicActions: [
        {
          phase: 'Core Operations',
          title: '8 Integrated Retail Modules Across 6 Branches',
          detail:
            'Architected Executive Command Dashboard, Counter POS + QRIS Telemetry, FEFO Inventory & Multi-UOM, Purchasing & Supplier Receiving, Inter-Branch Transfers, BPJPH/BPOM ≤30d Regulatory Radar, COA Financials, and Role-Based Audit Logs.',
        },
        {
          phase: 'Shrinkage Control',
          title: 'Automated FEFO Expiry Alerts & Blind Shift Close',
          detail:
            'Embedded First-Expired-First-Out stock rotation flags with automatic markdown alerts 30/14/7/3 days before expiry, paired with blind cashier shift-close reconciliation.',
        },
        {
          phase: 'Executive UX',
          title: 'High-Contrast Dark Emerald Command Interface',
          detail:
            'Designed a zero-clutter dark-emerald command surface (#062C22 + #10B981 telemetry) inside the prototype workspace giving executives visibility into simulated 6-branch GMV, margin, QRIS settlement, and regulatory readiness.',
        },
      ],
      impactMetrics: [
        { value: '8 Modules', label: 'End-to-End Architecture' },
        { value: '6 Branches', label: 'Simulated Telemetry' },
        { value: '≤30d Radar', label: 'FEFO & BPJPH/BPOM' },
      ],
      deliverables: [
        'Executive Multi-Branch Telemetry Dashboard',
        'Branch Access & Role-Based Security Portal',
        'FEFO Expiry & Multi-UOM Inventory Schema',
        'BPJPH Halal & BPOM ≤30d Compliance Ledger',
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
          fefoExpiry: 'Native FEFO + ≤30d Alerts',
          cashierControl: 'Blind Close + Audit',
          smeFit: 'Purpose-Built 1–20 Branches',
        },
      ],
      productPreviews: [
        {
          id: 'grocemart-dashboard',
          label: 'Executive Command Dashboard',
          caption:
            'Interactive 6-branch prototype dashboard modeling daily sales, QRIS settlement velocity, FEFO expiry alerts, stock valuation, and BPJPH/BPOM ≤30d compliance radar.',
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

    // ================= TIER 3: BLUEPRINTS & EDITORIAL =================
    {
      id: 'omnichannel-skincare-laundry',
      indexLabel: 'Case 10',
      title: 'Omnichannel Skincare E-Commerce & Multi-Branch Laundry Operations',
      shortSummary:
        'System architecture blueprint designed to synchronize physical retail POS, marketplace storefronts, WhatsApp order pipelines, QR garment tracing, and digital-scale laundry intake into one unified operational ledger.',
      tier: 'tier3',
      categories: ['Blueprints & Editorial'],
      accent: 'cobalt',
      badge: 'Architecture Blueprint',
      isBlueprint: true,
      visualPattern: 'omnichannel-retail',
      role: 'Commercial Systems Strategist & Solution Architect',
      sector: 'Omnichannel Skincare & Multi-Branch Laundry',
      organization: 'System Architecture Blueprint (Non-Live Concept)',
      timeline: 'Architecture Blueprint · Design Specification',
      techStack: [
        'Omnichannel Sync Workflows',
        'POS & Marketplace Webhooks',
        'QR Garment Tracing',
        'Digital-Scale Intake Integration',
        'WhatsApp Status Automation',
      ],
      problemContext: [
        'High-velocity promotional drops on marketplaces frequently clash with walk-in outlet purchases and WhatsApp reseller orders—exposing multi-channel retailers to stock-sync lag, cancellation risk, and marketplace penalties.',
        'Multi-branch laundry operators lack standardized QR garment tracing, digital-scale weight verification at intake, and automated ticket-to-pickup status transparency across washing stages.',
      ],
      strategicActions: [
        {
          phase: 'Inventory Spine',
          title: 'Channel Reservation & Stock-Sync Workflow',
          detail:
            'Specified centralized real-time stock buffers and webhook reservation rules so POS sales, marketplace checkouts, and WhatsApp invoices decrement a single authoritative inventory ledger.',
        },
        {
          phase: 'Service Pipeline',
          title: 'QR Tracing, Digital-Scale Intake & Risk Mitigation',
          detail:
            'Designed end-to-end garment tracking via printable QR tags linked to digital-scale weights, structured stage gates (Intake → Wash → QC → Ready), and automated WhatsApp pickup notifications to mitigate loss and billing disputes.',
        },
      ],
      impactMetrics: [
        { value: 'Sync Spec', label: 'Unified Ledger Design' },
        { value: 'QR + Scale', label: 'Laundry Tracing Flow' },
        { value: 'Risk Shield', label: 'Buffer & Stage Rules' },
      ],
      deliverables: [
        'Omnichannel Buffer & Allocation Workflow Spec',
        'Marketplace-to-ERP Webhook Integration Blueprint',
        'QR Garment Tracing & Digital-Scale Intake Spec',
        'WhatsApp Stage Notification & Risk Mitigation Matrix',
      ],
      inquiryTopic: 'Product Architecture & Commercial Systems',
    },
    {
      id: 'indonesian-grocery-erp-blueprint',
      indexLabel: 'Case 11',
      title: 'Indonesian Grocery ERP Market & Architecture Blueprint (2027 Research)',
      shortSummary:
        'Deep vertical product study benchmarking Odoo, Accurate & local POS ecosystems to design atomic multi-UOM carton-to-unit COGS, FEFO expiry control, and cashier leakage safeguards for Indonesian SMEs.',
      tier: 'tier3',
      categories: ['Blueprints & Editorial'],
      accent: 'cobalt',
      badge: 'Architecture Blueprint',
      isBlueprint: true,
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
        'Margin risk concentrates around three structural architecture gaps: multi-UOM conversion (Carton → Pack → Unit), unmanaged batch expiry spoilage, and unverified shift-close cash variances.',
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
        { value: 'Multi-UOM', label: 'Atomic COGS Model' },
        { value: '4 Platforms', label: 'Competitive Matrix' },
        { value: '2027 Spec', label: 'SME GTM Architecture' },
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
      indexLabel: 'Case 12',
      title: 'Executive Storytelling, Journalism & Technical Persuasion (13K+ LinkedIn)',
      shortSummary:
        'Transforming Communication Studies, national digital media & editorial contributor roots, and SEO discipline into bulletproof BRS documentation, C-Suite alignment decks, and an organic 13K+ LinkedIn authority.',
      tier: 'tier3',
      categories: ['Blueprints & Editorial'],
      accent: 'cobalt',
      badge: 'Leadership & Adoption Enabler',
      visualPattern: 'executive-editorial',
      role: 'Editorial Strategist & Executive Communicator',
      sector: 'Enterprise Advisory · Executive Writing · Thought Leadership',
      organization: 'National Digital Media & Editorial Contributor → 13K+ LinkedIn Network',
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
        { value: '13K+', label: 'LinkedIn Authority' },
        { value: 'Zero-Jargon', label: 'BRS & Board Decks' },
        { value: 'High Trust', label: 'Stakeholder Alignment' },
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
      subtitle: 'Forensic Audit & Risk Mapping',
      description:
        'Forensic audit of stalled requirements, vendor bottlenecks, and operational risk.',
      accent: 'cobalt',
    },
    {
      number: '02',
      title: 'Triage',
      subtitle: 'Scope Containment & Partial Go-Live',
      description:
        'Pragmatic scope containment & Partial Go-Live sequencing to halt financial bleed and restore core operations.',
      accent: 'cobalt',
    },
    {
      number: '03',
      title: 'Architect',
      subtitle: 'ERP, Data & SOP Blueprint',
      description:
        'End-to-end ERP, data, and SOP blueprint grounded in real field workflows.',
      accent: 'cobalt',
    },
    {
      number: '04',
      title: 'Integrate',
      subtitle: 'API & Cross-Module Sync',
      description:
        'API & cross-module synchronization across finance, inventory, compliance, and operations.',
      accent: 'cobalt',
    },
    {
      number: '05',
      title: 'Adopt & Grow',
      subtitle: 'Training & Commercial Scaling',
      description:
        'Executive/user training, change management, and commercial scaling.',
      accent: 'cobalt',
    },
  ] as ProcessStep[],

  credentials: [
    {
      title: 'Odoo 17 Functional Certification',
      issuer: 'Odoo Software Indonesia',
      credentialId: '0000984442',
      verifiedLabel: 'Technical & Product Credential',
      accent: 'cobalt',
    },
    {
      title: 'Microsoft AI Product Manager',
      issuer: 'Microsoft / Coursera Professional Certificate',
      credentialId: 'DQC0W18BCTKS',
      verifiedLabel: 'Technical & Product Credential',
      accent: 'cobalt',
    },
  ] as CredentialItem[],

  speaking: [
    {
      organization: '180 Degrees Consulting — Universitas Diponegoro (UNDIP)',
      role: 'Guest Speaker & Workshop Facilitator',
      topic: 'Enterprise ERP Procurement Processes & Solution Architecture',
      date: 'August 2026',
      summary:
        'Designed and facilitated practical ERP procurement architecture curriculum for management consulting cohorts.',
    },
  ],

  education: [
    {
      institution: 'University of London',
      programs: ['Corporate Strategy'],
      focus: 'Competitive positioning, market economics & commercial growth architecture',
    },
    {
      institution: 'Copenhagen Business School',
      programs: ['Strategic Management'],
      focus: 'Business model transformation & disciplined innovation execution',
    },
    {
      institution: 'Harvard Business Review / School',
      programs: ['Business & Strategy Coursework'],
      focus: 'Executive judgment, financial fluency & C-Suite stakeholder alignment',
    },
    {
      institution: 'Universitas Terbuka',
      programs: ['B.A. Candidate in Communication Studies'],
      focus: 'Strategic communication, investigative clarity, journalism & organizational persuasion',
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
      linkedinUrl: 'https://www.linkedin.com/in/noersuhasbi/',
    },
    {
      id: 'middle-ground-strategy',
      title: 'The Middle Ground Strategy: Rescuing a 1-Year Stalled Clinic ERP in 5 Months',
      category: 'Turnaround Playbook',
      accent: 'cobalt',
      readTime: '6 min read',
      publishedLabel: 'Case Essay · LinkedIn',
      excerpt:
        'When a multi-branch aesthetic & surgical clinic is operating live without Kemenkes (Satu Sehat) & Bea Cukai compliance after a year of ERP deadlock, perfection is your biggest liability.',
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
      linkedinUrl: 'https://www.linkedin.com/in/noersuhasbi/',
    },
    {
      id: 'warmindo-grocemart-architecture',
      title: 'From Warmindo POS to Multi-Branch Grocery ERP: Lessons in Real-World Architecture',
      category: 'Product & Retail',
      accent: 'teal',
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
      linkedinUrl: 'https://www.linkedin.com/in/noersuhasbi/',
    },
  ] as EditorialArticle[],

  cv: {
    executiveSummary:
      'IT Project Manager, Solution Architect & Certified Odoo 17 Functional Consultant with 5+ years spanning commercial strategy, technical persuasion, and enterprise ERP delivery. Proven track record rescuing deadlocked enterprise ERPs (5-month medical clinic turnaround to 100% Satu Sehat & Bea Cukai compliance), consolidating 8+ consumer brands into a 60K–150K user Super App (+35% cross-selling), delivering 7 full-cycle enterprise ERP implementations, originating an estimated IDR 3B–5B qualified enterprise pipeline (15–20 monthly discovery meetings), and cutting holding financial consolidation time by 48%.',
    experience: [
      {
        period: 'Systems Analysis Mandate',
        role: 'Systems Analyst & Operational Fleet Digitization Lead',
        organization: 'Enterprise ERP Delivery Practice',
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
        role: 'Lead ERP Specialist & IT Project Manager',
        organization: 'Multi-Sector ERP Consulting Practice',
        location: 'Jakarta & Greater BSD, Indonesia',
        summary:
          'Delivered 7 full-cycle enterprise ERP implementations including a critical medical ERP turnaround rescue across Healthcare, Supply Chain, Education, and F&B for 150+ daily concurrent operators.',
        highlights: [
          'Rescued a 1+ year deadlocked BSD plastic surgery clinic ERP in 5 months (3m analysis + 2m remediation) achieving 100% Satu Sehat & Bea Cukai compliance with zero downtime.',
          'Standardized bulletproof BRS authoring, Hybrid Waterfall & Agile delivery governance, Real-Time Barcode WMS stock control, and holding financial consolidation (-48% close cycle).',
        ],
      },
      {
        period: 'Multi-Brand Digital Program',
        role: 'Solution Architect & Commercial Systems Strategist',
        organization: 'Enterprise Holding & Omnichannel Architecture Programs',
        location: 'Indonesia',
        summary:
          'Architected multi-brand Super App consolidation (8+ brands, 60K–150K active users) and originated IDR 3B–5B qualified enterprise pre-sales pipeline across 18 months (100+ raw B2B prospects, 15–20 monthly discovery meetings).',
        highlights: [
          'Lifted multi-brand cross-selling by +35% through unified loyalty CRM and API architecture & systems integration.',
          'Designed omnichannel stock-sync workflows, QR garment tracing, and digital-scale intake specifications.',
        ],
      },
      {
        period: 'Live Product Labs & Strategic Research',
        role: 'Principal Product Architect',
        organization: 'GroceMart ERP Prototype & Warkop PD 28 Commerce OS',
        location: 'Indonesia',
        summary:
          'Engineered an 8-module multi-branch organic grocery ERP working prototype (6 branches simulated telemetry, FEFO, BPJPH/BPOM ≤30d radar, COA, QRIS) and a self-initiated offline-first F&B POS + local SEO growth lab.',
        highlights: [
          'Authored the 2027 Indonesian Grocery ERP Market & Architecture Blueprint benchmarking Odoo, Accurate, and local POS vendors.',
        ],
      },
      {
        period: 'Editorial & Communication Foundation',
        role: 'Journalist, SEO Strategist & Executive Writer',
        organization: 'National Digital Media & Editorial Contributor (13K+ LinkedIn)',
        location: 'Indonesia',
        summary:
          'Combined Communication Studies (Universitas Terbuka), 6,500+ Jakarta cross-functional business community reach, and 1,000+ published articles (271K+ organic views) into enterprise BRS clarity and C-Suite persuasion.',
        highlights: [
          'Bridges technical engineering teams, frontline staff, and C-Suite decision-makers with zero-jargon precision and technical SEO rigor (Screaming Frog / PageSpeed).',
        ],
      },
    ] as CareerEntry[],
    coreCompetencies: [
      'Odoo 17 Functional Architecture',
      'ERP Crisis Turnaround & Triage',
      'Satu Sehat EMR & Bea Cukai Compliance',
      'Super App & API Architecture & Systems Integration',
      'Multi-Branch Retail ERP (FEFO, Multi-UOM, BPJPH/BPOM)',
      'Oracle Apex & Holding Financial Consolidation',
      'Barcode WMS & Business Process Reengineering',
      'Offline-First POS & Immutable Ledgers',
      'ITIL Audit & Python/SQL Diagnostics',
      'Hybrid Waterfall & Agile Delivery Governance',
      'Commercial Pre-Sales & Pipeline Origination',
      'Omnichannel Sync Blueprints & Technical SEO',
    ],
  },

  contact: {
    headline: 'Looking for a Turnaround Lead, Solution Architect, or Commercial Systems Strategist?',
    subtext:
      'Available for enterprise ERP leadership mandates, high-stakes ERP turnarounds, multi-branch retail/POS product architecture, and advisory engagements.',
    topics: [
      'Full-Time ERP Leadership Role',
      'ERP Turnaround & Solution Advisory',
      'Product Architecture & Commercial Systems',
      'Speaking & Editorial Collaboration',
    ] as InquiryTopic[],
  },
} as const;
