import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ShoppingCart, Briefcase, Landmark, Check } from 'lucide-react';
import Container from '../common/Container';
import SectionHeader from '../common/SectionHeader';

const INDUSTRIES_LIST = [
  {
    icon: Building2,
    title: 'Enterprise & Corporate Systems',
    focus: 'Scale & High-Availability',
    description: 'High-availability bespoke web portals, corporate extranets, and centralized administrative consoles designed for complex enterprise organizational structures.',
    capabilities: ['Role-Based Access Control', 'Multi-tenant Data Partitioning', 'Unified Single Sign-On (SSO)'],
  },
  {
    icon: ShoppingCart,
    title: 'Retail & Cross-Border E-commerce',
    focus: 'Conversion & Omni-Channel',
    description: 'Scalable multi-currency storefronts, real-time catalog synchronization, and sub-second checkout funnels that maximize average order value across global borders.',
    capabilities: ['Dynamic Multi-Currency Pricing', 'Automated Inventory Webhooks', 'Fraud Prevention Integration'],
  },
  {
    icon: Briefcase,
    title: 'Professional Services & Consulting',
    focus: 'Pipeline & Workflow Automation',
    description: 'Tailored CRM pipelines, dynamic client intake workflows, automated proposal generation, and client portal tracking that reduce administrative friction.',
    capabilities: ['Automated Lead Intake & Scoring', 'E-Signature Document Handlers', 'Client Telemetry Dashboards'],
  },
  {
    icon: Landmark,
    title: 'Fintech & Cross-Border Logistics',
    focus: 'Security & Transaction Integrity',
    description: 'High-security financial microservices, automated payment reconciliations, freight tracking dashboards, and compliance-oriented reporting engines.',
    capabilities: ['Immutable Audit Logs', 'High-Throughput Asynchronous Queues', 'Strict E.164 & KYC Validation'],
  },
];

export default function IndustriesSection() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-ira-border-light relative overflow-hidden">
      <Container size="wide">
        <SectionHeader
          badge="Domain Expertise"
          title="Engineered for Key Industry Verticals"
          subtitle="Delivering domain-specific software architecture that accelerates operational velocity and unlocks sustained market expansion."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {INDUSTRIES_LIST.map((ind) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="bg-ira-white-warm rounded-luxury border border-ira-border-light p-8 shadow-sm hover:shadow-luxury hover:border-ira-gold/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white border border-ira-gold/30 text-ira-gold flex items-center justify-center shadow-sm">
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-charcoal bg-white px-3 py-1 rounded-md border border-ira-border-light">
                      {ind.focus}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-3">
                    {ind.title}
                  </h3>

                  <p className="text-sm text-ira-grey-warm leading-relaxed mb-6">
                    {ind.description}
                  </p>

                  <ul className="space-y-2 pt-4 border-t border-ira-border-light/70">
                    {ind.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-xs text-ira-charcoal font-medium">
                        <Check className="w-3.5 h-3.5 text-ira-gold flex-shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

