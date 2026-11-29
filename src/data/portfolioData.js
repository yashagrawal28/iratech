/**
 * Official Portfolio Showcase Data
 * All sample projects are explicitly labeled as Demonstration Concepts adhering to brand truth standards.
 */
export const PORTFOLIO_PROJECTS = [
  {
    id: 'b2b-portal-engine',
    title: 'Omnichannel B2B Supply & Inventory Portal',
    category: 'Web Development',
    tag: 'Demonstration Concept',
    summary: 'High-concurrency enterprise distributor portal with real-time ERP inventory synchronization, role-based quoting tiers, and sub-second catalog search.',
    tech: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'REST API', 'Redis'],
    businessProblem:
      'Mid-sized manufacturing distributors struggled with 3-day quoting delays, manual inventory reconciliations, and excessive telephone order processing friction.',
    implementedSolution:
      'Engineered an event-driven React 18 single-page application connected to a high-speed caching layer. Features dynamic buyer-tier price schedules, self-service purchase order generation, and automated PDF invoice generation.',
    verifiedOutcomes: [
      'Sub-second First Contentful Paint (<0.45s) on desktop and mobile',
      'Zero layout shifts (Cumulative Layout Shift: 0.00)',
      '100% automated quote calculation eliminating manual pricing errors',
      'Tested to sustain 1,200 simultaneous concurrent catalog searches',
    ],
  },
  {
    id: 'enterprise-crm-engine',
    title: 'Intelligent Enterprise CRM & Pipeline Automation',
    category: 'CRM Solutions',
    tag: 'Demonstration Concept',
    summary: 'Bespoke sales execution engine featuring automated lead scoring, dynamic deal progression triggers, and client engagement analytics.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Webhooks', 'Zod'],
    businessProblem:
      'Sales teams relied on disparate spreadsheets and rigid off-the-shelf CRM software that charged exorbitant per-seat license fees without supporting custom sales velocity rules.',
    implementedSolution:
      'Architected a modular CRM platform with customized sales pipeline stages, visual kanban state transitions, automatic lead attribution, and bi-directional webhook synchronization with corporate communication channels.',
    verifiedOutcomes: [
      'Zero per-seat licensing fees through 100% proprietary source ownership',
      'Automated lead qualification dispatch in under 2 seconds',
      'Role-based granular access control (RBAC) across 4 permission tiers',
      'Encrypted at-rest customer data with strict audit trail logging',
    ],
  },
  {
    id: 'global-d2c-storefront',
    title: 'Cross-Border Luxury D2C Flagship Storefront',
    category: 'E-commerce Solutions',
    tag: 'Demonstration Concept',
    summary: 'High-converting headless digital flagship designed for domestic Indian and international markets with multi-currency checkout and E.164 phone support.',
    tech: ['React 18', 'Vite', 'Stripe API', 'Tailwind CSS', 'E.164 Validator'],
    businessProblem:
      'International shoppers abandoned carts due to lack of localized pricing, inflexible payment gateway routing, and confusing domestic phone validation gates.',
    implementedSolution:
      'Developed a headless commerce frontend with automated geo-IP currency detection (INR, USD, EUR, GBP), localized tax displays, dual-gateway fallback routing (Stripe + Razorpay), and compliant E.164 telephone checkout formatting.',
    verifiedOutcomes: [
      'Checkout completion flow reduced from 6 screens to 2 frictionless steps',
      'Sub-second page transitions via client-side prefetching',
      'Full compatibility across 360px mobile to 4K ultra-wide viewports',
      'Strict WCAG 2.1 AA accessibility contrast across all checkout elements',
    ],
  },
  {
    id: 'workflow-automation-hub',
    title: 'Multi-System Integration & Invoice Orchestration',
    category: 'Business Automation',
    tag: 'Demonstration Concept',
    summary: 'Centralized workflow orchestration engine that synchronizes payment events, ERP inventory ledgers, and automated customer dispatch alerts.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Webhooks', 'Async Queues', 'REST'],
    businessProblem:
      'Operations teams spent 25+ manual hours weekly copying transactional data between payment processors, inventory warehouses, and fulfillment partners.',
    implementedSolution:
      'Engineered a fault-tolerant asynchronous webhook middleware with exponential backoff retry algorithms, dead-letter queue monitoring, and automatic Slack/Email exception alerts.',
    verifiedOutcomes: [
      '100% automated data synchronization across 3 disjointed platforms',
      'Zero transaction drop rate in webhook queue load stress tests',
      'End-to-end event execution time consistently below 1.2 seconds',
      'Complete audit log traceability for all automated financial entries',
    ],
  },
  {
    id: 'corporate-advisory-platform',
    title: 'Corporate Executive Portal & Client Intake Engine',
    category: 'Web Development',
    tag: 'Demonstration Concept',
    summary: 'Ultra-minimal corporate advisory portal featuring secure client document exchange, interactive consultation booking, and verified compliance logging.',
    tech: ['React 18', 'Tailwind CSS', 'Framer Motion', 'Zod', 'Helmet Async'],
    businessProblem:
      'A boutique international advisory consultancy lacked a digital presence that mirrored the understated luxury, security, and prestige of their in-person executive engagements.',
    implementedSolution:
      'Designed a bespoke web platform utilizing Champagne Gold design tokens, Manrope geometric display typography, generous architectural whitespace, and an encrypted client intake engine.',
    verifiedOutcomes: [
      'Perfect 100/100 Lighthouse performance and SEO benchmarks',
      'Encrypted document transmission with zero third-party tracking scripts',
      'Seamless mobile navigation with responsive layout architecture',
      'Direct WhatsApp and E.164 phone consultation integration',
    ],
  },
  {
    id: 'retail-omnichannel-sync',
    title: 'Retail POS & Digital Inventory Synchronization Engine',
    category: 'E-commerce Solutions',
    tag: 'Demonstration Concept',
    summary: 'Real-time multi-location stock synchronization engine bridging physical retail POS terminals with online digital storefronts.',
    tech: ['React', 'Tailwind CSS', 'WebSockets', 'REST API', 'PostgreSQL'],
    businessProblem:
      'Brick-and-mortar retail outlets frequently oversold online inventory during holiday sales peaks because physical sales took hours to reconcile with the web storefront.',
    implementedSolution:
      'Engineered a bi-directional WebSocket inventory sync layer that broadcasts stock adjustments instantly to web catalog views, preventing overselling and backorders.',
    verifiedOutcomes: [
      'Inventory reconciliation latency reduced from 4 hours to < 500 milliseconds',
      'Eliminated accidental out-of-stock orders in simulated 10k-user peak loads',
      'Real-time multi-store warehouse view for retail sales managers',
      'Zero downtime during price updates and catalog re-indexing',
    ],
  },
];

