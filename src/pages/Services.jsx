import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import {
  Globe,
  Database,
  ShoppingBag,
  Cpu,
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Zap,
  Code2,
  Workflow,
  Sparkles,
  Layers,
  CheckCircle2,
} from 'lucide-react';

const SERVICES_DETAILED = [
  {
    id: 'web-development',
    title: 'Web Development',
    badge: 'Custom Digital Frontends',
    tagline: 'High-Performance Web Platforms Engineered for Scale',
    icon: Globe,
    overview:
      'We design and engineer bespoke web applications, corporate digital headquarters, and customer-facing platforms. We strictly eschew generic WordPress themes and heavy website builders in favor of custom React, Vite, and modular Tailwind architectures.',
    capabilities: [
      'Sub-second First Contentful Paint (< 0.45s) and zero Cumulative Layout Shift',
      'Mobile-first responsive fluid grids optimized from 360px up to 4K displays',
      'Accessible WCAG 2.1 AA compliant color contrast and semantic keyboard navigation',
      'SEO-engineered metadata with pre-rendered social OpenGraph integrations',
      'Custom headless CMS and API-first content delivery models',
      'Zero bloated dependencies or superfluous third-party tracking scripts',
    ],
    deliverables: [
      'Production-ready React & Vite codebase with 100% client IP transfer',
      'Structured component design tokens aligned with your brand guidelines',
      'Comprehensive deployment pipeline (CI/CD) and hosting configuration',
      'Technical architecture documentation and maintainer guides',
    ],
    tech: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript (ESNext)', 'REST / GraphQL'],
  },
  {
    id: 'crm-solutions',
    title: 'CRM Solutions',
    badge: 'Enterprise Pipelines',
    tagline: 'Bespoke Customer Relationship Systems with Zero Per-Seat Licensing Fees',
    icon: Database,
    overview:
      'Off-the-shelf CRM software forces businesses into rigid, generic workflows while imposing exorbitant monthly per-seat licensing fees. IRA TECH builds custom CRM architectures tailored to your specific sales pipelines, partner networks, and customer lifecycle flows.',
    capabilities: [
      'Visual drag-and-drop deal flow stages with customizable velocity triggers',
      'Custom customer data fields, account segmentation, and interaction timelines',
      'Automated lead qualification dispatch and intelligent broker assignment',
      'Role-based access control (RBAC) across sales reps, managers, and executives',
      'Bi-directional synchronization with email, WhatsApp, and internal communications',
      'Encrypted at-rest customer records with immutable audit log histories',
    ],
    deliverables: [
      'Complete proprietary CRM source code without ongoing per-seat subscriptions',
      'Custom PostgreSQL schema modeling your exact business entity relationships',
      'Automated webhook handlers connecting your marketing and sales funnels',
      'Administrative dashboards with executive conversion analytics',
    ],
    tech: ['React', 'PostgreSQL', 'Node.js', 'Redis', 'Webhooks', 'Zod Validation'],
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    badge: 'Transaction Architectures',
    tagline: 'High-Converting Digital Flagships for Domestic & Global Commerce',
    icon: ShoppingBag,
    overview:
      'We engineer headless digital storefronts designed to maximize conversion rates and average order values. Built with native dual-market capability, our architectures seamlessly process domestic Indian payments (UPI, RuPay, Netbanking) and international currencies.',
    capabilities: [
      'Frictionless checkout experiences with localized geo-IP currency displays',
      'Compliant E.164 international telephone number formatting to prevent order drop-offs',
      'Real-time WebSocket inventory and ERP synchronization preventing overselling',
      'Multi-region high-concurrency architecture that thrives during flash sales',
      'Dynamic cross-border tax calculation and automated duties reconciliation',
      'Headless architecture decoupled from restrictive platform lock-in',
    ],
    deliverables: [
      'High-converting digital storefront codebase with sub-second page transitions',
      'Unified payment gateway integration (Stripe, Razorpay, Apple Pay, Google Pay)',
      'Product catalog and digital asset management infrastructure',
      'Automated order confirmation, tax invoice generation, and courier tracking feeds',
    ],
    tech: ['React 18', 'Stripe API', 'Tailwind CSS', 'WebSockets', 'E.164 Standard', 'Cloudflare Edge'],
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    badge: 'Workflow Orchestration',
    tagline: 'Intelligent Event Pipelines That Eliminate Repetitive Manual Overhead',
    icon: Cpu,
    overview:
      'Disconnected software applications create operational friction, lost hours, and human error. IRA TECH designs intelligent asynchronous event pipelines that connect your storefronts, ERPs, CRMs, and accounting platforms into an automated operational engine.',
    capabilities: [
      'End-to-end API orchestration and custom webhooks connecting disjointed tools',
      'Automated quotation-to-invoice generation with dynamic PDF rendering',
      'Zero-data-loss asynchronous queue processing with exponential retry backoff',
      'Automated notifications dispatched to team Slack channels and customer WhatsApp',
      'Real-time ledger reconciliation between payment gateways and financial ERPs',
      'Elimination of manual copy-paste spreadsheet operations across departments',
    ],
    deliverables: [
      'Resilient webhook middleware deployed on scalable serverless infrastructure',
      'Dead-letter queue monitoring and automated exception alert systems',
      'Automated batch report generators delivering daily executive telemetry',
      'Visual process flow documentation and integration test suites',
    ],
    tech: ['Node.js', 'Python', 'Redis Queues', 'Webhooks', 'BullMQ', 'Serverless APIs'],
  },
];

export default function Services() {
  return (
    <div className="pb-20">
      <SEO
        title="Services — Web Development, CRM, E-commerce & Automation"
        description="Explore IRA TECH's 4 core service pillars: Custom Web Development, Bespoke CRM Solutions, Cross-Border E-commerce, and Intelligent Business Automation."
      />

      {/* Hero Header */}
      <section className="pt-16 pb-20 sm:pt-20 sm:pb-28 bg-ira-white-warm border-b border-ira-border-light relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-ira-gold/10 blur-[130px] rounded-full pointer-events-none" />

        <Container size="default" className="relative z-10 text-center">
          <Badge variant="gold" icon={Sparkles} className="mb-5">
            Core Service Verticals
          </Badge>

          <h1 className="heading-display-1 text-ira-charcoal max-w-4xl mx-auto mb-6">
            Disciplined Technology Services Engineered for Growth.
          </h1>

          <p className="text-body-lead max-w-3xl mx-auto mb-10">
            We specialize in four focused technical verticals. Every platform is architected from clean foundations using modern modular components, accessible design tokens, and verifiable performance SLAs.
          </p>

          {/* Quick-Anchor Navigation Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SERVICES_DETAILED.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-xs font-semibold px-4 py-2 rounded-lg bg-white border border-ira-border-light text-ira-charcoal hover:border-ira-gold hover:text-ira-gold shadow-sm transition-all"
              >
                {s.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Detailed Services Vertical Sections */}
      <div className="space-y-16 sm:space-y-24 py-16 sm:py-24">
        {SERVICES_DETAILED.map((service, index) => {
          const Icon = service.icon;
          const isEven = index % 2 === 0;

          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-28"
            >
              <Container size="wide">
                <div className="rounded-2xl border border-ira-border-light bg-white p-8 sm:p-12 lg:p-16 shadow-luxury">
                  {/* Service Header Row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-ira-border-light mb-10">
                    <div className="flex items-start gap-5">
                      <div className="w-14 h-14 rounded-xl bg-ira-gold/10 border border-ira-gold/25 text-ira-gold flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Icon className="w-7 h-7 stroke-[1.8]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-ira-gold">
                            Vertical {index + 1}
                          </span>
                          <span className="text-ira-border-light" aria-hidden="true">&bull;</span>
                          <Badge variant="charcoal" size="sm">
                            {service.badge}
                          </Badge>
                        </div>
                        <h2 className="heading-section-2 text-ira-charcoal">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <Button
                      to={`/contact?service=${service.id}`}
                      variant="primary"
                      size="md"
                      icon={ArrowUpRight}
                      className="self-start md:self-auto"
                    >
                      Inquire About {service.title}
                    </Button>
                  </div>

                  {/* Overview Text */}
                  <div className="max-w-4xl mb-12">
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-ira-charcoal mb-4">
                      {service.tagline}
                    </h3>
                    <p className="text-body-lead leading-relaxed">
                      {service.overview}
                    </p>
                  </div>

                  {/* Capabilities & Deliverables Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
                    {/* Key Technical Capabilities (Col 7) */}
                    <div className="lg:col-span-7">
                      <h4 className="text-sm font-heading font-bold uppercase tracking-wider text-ira-charcoal mb-5 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-ira-gold" />
                        <span>Technical Capabilities & Performance Standards</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.capabilities.map((cap, cIdx) => (
                          <div
                            key={cIdx}
                            className="p-4 rounded-xl bg-ira-white-warm border border-ira-border-light text-xs text-ira-charcoal leading-relaxed flex items-start gap-3"
                          >
                            <Check className="w-4 h-4 text-ira-gold flex-shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* What We Deliver (Col 5) */}
                    <div className="lg:col-span-5 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-heading font-bold uppercase tracking-wider text-ira-charcoal mb-5 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-ira-gold" />
                          <span>Tangible Client Deliverables</span>
                        </h4>

                        <div className="p-6 rounded-xl bg-ira-white-warm border border-ira-border-light space-y-3.5 mb-6">
                          {service.deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="flex items-start gap-2.5 text-xs text-ira-charcoal">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                              <span className="font-medium">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack Pills */}
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-grey-warm block mb-2">
                          Core Technology Stack
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.tech.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] font-mono font-medium bg-white px-2.5 py-1 rounded-md border border-ira-border-light text-ira-charcoal"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      {/* Enterprise Architecture Standards Section */}
      <Section spacing="default" theme="warm">
        <SectionHeader
          badge="Enterprise SLA Standards"
          title="Universal Architectural Guarantees"
          subtitle="Regardless of which service vertical you engage, every IRA TECH platform conforms to four non-negotiable engineering commitments."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <span className="text-xs font-mono font-bold text-ira-gold uppercase block mb-1">
              01 &bull; Performance
            </span>
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              Sub-Second Velocity
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Targeting sub-500ms paint times and zero layout shifts (CLS 0.00) across every device viewport.
            </p>
          </Card>

          <Card className="p-6">
            <span className="text-xs font-mono font-bold text-ira-gold uppercase block mb-1">
              02 &bull; Accessibility
            </span>
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              WCAG 2.1 AA Compliance
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Calibrated text-to-background contrast, semantic ARIA roles, and full keyboard navigation readiness.
            </p>
          </Card>

          <Card className="p-6">
            <span className="text-xs font-mono font-bold text-ira-gold uppercase block mb-1">
              03 &bull; Global Dual-Market
            </span>
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              E.164 & Multi-Currency
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Standardized phone and currency handling ready for domestic Indian and cross-border international users.
            </p>
          </Card>

          <Card className="p-6">
            <span className="text-xs font-mono font-bold text-ira-gold uppercase block mb-1">
              04 &bull; Code Ownership
            </span>
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              100% IP Transfer
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Full repository handover upon sign-off with zero recurring vendor lock-in or licensing debt.
            </p>
          </Card>
        </div>
      </Section>

      {/* CTA Footer */}
      <Section spacing="default" theme="dark">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="gold" className="mb-4">
            Custom Proposals
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-6">
            Have a Specific Architectural Requirement in Mind?
          </h2>
          <p className="text-base text-ira-grey-light leading-relaxed mb-8">
            Tell us about your technical objectives, integration dependencies, or performance bottlenecks. Our architecture team will formulate a custom proposal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Request Architectural Proposal
            </Button>
            <Button to="/portfolio" variant="darkOutline" size="lg">
              Review Demonstration Work
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
