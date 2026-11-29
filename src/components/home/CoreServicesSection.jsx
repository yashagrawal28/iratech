import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Database, ShoppingBag, Cpu, ArrowUpRight, Check, Zap, Workflow, ShieldCheck, Layers } from 'lucide-react';
import Container from '../common/Container';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import Badge from '../common/Badge';

const SERVICES_DETAILED = [
  {
    id: 'web-development',
    title: 'Web Development',
    badge: 'Custom Architecture',
    description: 'High-performance web applications, bespoke corporate platforms, and scalable digital frontends built with React, Vite, and modern modular architecture.',
    icon: Globe,
    highlights: [
      'Sub-second first contentful paint (FCP)',
      'Mobile-first responsive fluid grids',
      'Accessible WCAG 2.1 AA compliant interfaces',
      'SEO & OpenGraph metadata optimization',
    ],
    mockupType: 'browser',
  },
  {
    id: 'crm-solutions',
    title: 'CRM Solutions',
    badge: 'Enterprise Pipelines',
    description: 'Customized customer relationship management platforms engineered around specific enterprise sales pipelines and client workflows.',
    icon: Database,
    highlights: [
      'Visual drag-and-drop lead stage management',
      'Custom fields & client account segmentation',
      'Automated email & webhook notification triggers',
      'Role-based security & granular permissions',
    ],
    mockupType: 'pipeline',
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    badge: 'High-Converting Stores',
    description: 'High-converting, resilient digital storefronts and transactional architectures built for domestic Indian and cross-border international commerce.',
    icon: ShoppingBag,
    highlights: [
      'Multi-currency pricing & dynamic tax calculation',
      'Omnichannel inventory & ERP synchronization',
      'Frictionless checkout with international payment gateways',
      'High-concurrency flash sale resilience',
    ],
    mockupType: 'cart',
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    badge: 'Intelligent Orchestration',
    description: 'Intelligent workflow automation, API orchestrations, and process optimization that reduce overhead and accelerate enterprise velocity.',
    icon: Cpu,
    highlights: [
      'End-to-end API integrations & custom webhooks',
      'Automated invoice generation & PDF reporting',
      'Zero-data-loss asynchronous queue processing',
      'Cross-system synchronization between ERP, CRM & Storefront',
    ],
    mockupType: 'workflow',
  },
];

function ServiceIllustration({ type }) {
  switch (type) {
    case 'browser':
      return (
        <div className="w-full bg-white rounded-xl border border-ira-border-light shadow-luxury p-4 font-mono text-[11px] text-ira-charcoal overflow-hidden">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-ira-border-light">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[10px] text-ira-gold font-bold">React 18 Component Shell</span>
          </div>
          <div className="space-y-2">
            <div className="h-6 rounded bg-ira-white-warm flex items-center px-2.5 justify-between">
              <span className="text-ira-grey-warm">&lt;Header sticky=&#123;true&#125; /&gt;</span>
              <span className="text-emerald-600 font-bold">200 OK</span>
            </div>
            <div className="h-14 rounded bg-ira-gold/10 border border-ira-gold/30 flex flex-col justify-center px-3">
              <span className="text-ira-charcoal font-bold">&lt;HeroSection layout="luxury" /&gt;</span>
              <span className="text-ira-grey-warm text-[10px]">LCP: 0.42s &bull; CLS: 0.00</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded bg-ira-white-warm p-2 text-ira-grey-warm">&lt;FeatureGrid /&gt;</div>
              <div className="h-10 rounded bg-ira-white-warm p-2 text-ira-grey-warm">&lt;InteractiveForm /&gt;</div>
            </div>
          </div>
        </div>
      );
    case 'pipeline':
      return (
        <div className="w-full bg-white rounded-xl border border-ira-border-light shadow-luxury p-4 text-[11px] text-ira-charcoal overflow-hidden">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-ira-border-light">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-ira-charcoal">Deal Flow Pipeline</span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Real-Time Sync</span>
          </div>
          <div className="space-y-2">
            <div className="p-2.5 rounded-lg border border-ira-border-light bg-ira-white-warm flex items-center justify-between">
              <div>
                <strong className="block text-ira-charcoal font-sans text-xs">Global Enterprise Corp</strong>
                <span className="text-ira-grey-warm text-[10px]">Custom CRM Setup</span>
              </div>
              <span className="text-ira-gold font-bold font-mono">$48,000</span>
            </div>
            <div className="p-2.5 rounded-lg border border-ira-gold/40 bg-ira-gold/5 flex items-center justify-between">
              <div>
                <strong className="block text-ira-charcoal font-sans text-xs">Cross-Border Retailer</strong>
                <span className="text-ira-gold text-[10px] font-semibold">Stage: Architecture Review</span>
              </div>
              <span className="text-ira-charcoal font-bold font-mono">$72,500</span>
            </div>
          </div>
        </div>
      );
    case 'cart':
      return (
        <div className="w-full bg-white rounded-xl border border-ira-border-light shadow-luxury p-4 text-[11px] text-ira-charcoal overflow-hidden">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-ira-border-light">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-ira-charcoal">Global Transaction Engine</span>
            <span className="text-[10px] font-bold text-ira-gold font-mono">E.164 & Multi-Currency</span>
          </div>
          <div className="space-y-2 font-mono">
            <div className="flex justify-between items-center text-xs p-2 rounded bg-ira-white-warm">
              <span className="font-sans text-ira-grey-warm">Currency Mode:</span>
              <span className="font-bold text-ira-charcoal">USD / EUR / INR Auto-Geo</span>
            </div>
            <div className="flex justify-between items-center text-xs p-2 rounded bg-ira-white-warm">
              <span className="font-sans text-ira-grey-warm">Payment Gateway:</span>
              <span className="text-emerald-600 font-bold">Stripe + Razorpay Unified</span>
            </div>
            <div className="p-2 rounded bg-ira-gold/10 border border-ira-gold/30 flex justify-between items-center">
              <span className="font-sans font-bold text-ira-charcoal">Cart Conversion Rate:</span>
              <span className="font-bold text-ira-gold text-xs">4.82% (+1.4%)</span>
            </div>
          </div>
        </div>
      );
    case 'workflow':
      return (
        <div className="w-full bg-white rounded-xl border border-ira-border-light shadow-luxury p-4 text-[11px] text-ira-charcoal overflow-hidden">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-ira-border-light">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-ira-charcoal">Workflow Orchestration</span>
            <span className="text-[10px] font-bold text-emerald-600">Zero Manual Tasks</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-ira-charcoal text-white flex items-center justify-center font-bold text-[10px]">1</span>
              <span className="font-sans text-ira-charcoal">Lead Inquired via International Form</span>
            </div>
            <div className="flex items-center gap-2 text-xs pl-7 text-ira-gold font-mono text-[10px]">
              &darr; Auto-verified (E.164 Phone & Domain)
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-ira-gold text-white flex items-center justify-center font-bold text-[10px]">2</span>
              <span className="font-sans text-ira-charcoal">Synced to CRM Pipeline & Slack Alert</span>
            </div>
            <div className="flex items-center gap-2 text-xs pl-7 text-emerald-600 font-mono text-[10px]">
              &darr; Instant Confirmation Dispatched (&lt; 2s)
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default function CoreServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white border-b border-ira-border-light relative scroll-mt-20">
      <Container size="wide">
        <SectionHeader
          badge="Specialized Capabilities"
          badgeIcon={Workflow}
          title="Core Services Built for Enterprise Growth"
          subtitle="Four disciplined technical pillars engineered to eliminate operational bottlenecks and deliver sustainable digital leverage."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES_DETAILED.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-luxury border border-ira-border-light bg-ira-white-warm p-7 sm:p-9 shadow-luxury hover:shadow-luxury-hover hover:border-ira-gold/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 p-3 rounded-xl bg-white border border-ira-gold/30 text-ira-gold flex items-center justify-center shadow-sm">
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <Badge variant="gold" size="sm">
                      {service.badge}
                    </Badge>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-heading font-bold text-ira-charcoal mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ira-grey-warm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Custom Illustrative Diagram / Mockup */}
                  <div className="mb-6">
                    <ServiceIllustration type={service.mockupType} />
                  </div>

                  {/* Feature Highlights */}
                  <ul className="space-y-2.5 mb-8">
                    {service.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-ira-charcoal font-medium">
                        <Check className="w-4 h-4 text-ira-gold flex-shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action */}
                <div className="pt-5 border-t border-ira-border-light flex items-center justify-between mt-auto">
                  <Button
                    to={`/services#${service.id}`}
                    variant="ghost"
                    size="sm"
                    icon={ArrowUpRight}
                    className="p-0 text-ira-gold hover:bg-transparent font-semibold tracking-wider uppercase text-xs"
                  >
                    Explore Technical Specs
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

