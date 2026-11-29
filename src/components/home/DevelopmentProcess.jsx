import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Terminal, CheckCheck, Rocket } from 'lucide-react';
import Container from '../common/Container';
import SectionHeader from '../common/SectionHeader';

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Discovery & System Scoping',
    subtitle: 'Strategic Technical Architecture',
    description: 'We analyze your workflows, technical bottlenecks, and market requirements. Every architecture begins with explicit data modeling and boundary definition.',
  },
  {
    step: '02',
    icon: PenTool,
    title: 'Design System & UX Engineering',
    subtitle: 'Minimal Luxury Prototyping',
    description: 'Translating brand guidelines into atomic components, fluid typography, and responsive grid layouts before a single line of backend logic is drafted.',
  },
  {
    step: '03',
    icon: Terminal,
    title: 'Full-Stack Development',
    subtitle: 'React, Vite & API Orchestration',
    description: 'Precision engineering adhering to strict modularity. Reusable React components, seamless state management, and resilient webhook integration.',
  },
  {
    step: '04',
    icon: CheckCheck,
    title: 'Audits & SLA Stress Testing',
    subtitle: 'WCAG 2.1 AA & Speed Benchmarks',
    description: 'Rigorous cross-browser verification, sub-second latency profiling, and accessible contrast validation to guarantee enterprise compliance.',
  },
  {
    step: '05',
    icon: Rocket,
    title: 'Deployment & Asset Handover',
    subtitle: '100% Client Code Ownership',
    description: 'Production launch on high-availability cloud infrastructure with complete documentation, source repository handover, and zero proprietary lock-in.',
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-ira-border-light relative overflow-hidden">
      <Container size="wide">
        <SectionHeader
          badge="Disciplined Execution"
          title="Our Structured Engineering Lifecycle"
          subtitle="From initial discovery to production handover, every milestone is structured for transparent velocity and enterprise durability."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-ira-white-warm rounded-luxury border border-ira-border-light p-6 shadow-sm hover:shadow-luxury hover:border-ira-gold/40 transition-all duration-300 flex flex-col justify-between relative"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-heading font-extrabold text-ira-gold font-mono">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-white border border-ira-border-light text-ira-charcoal flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5 text-ira-gold stroke-[1.8]" />
                    </div>
                  </div>

                  <h3 className="text-base font-heading font-bold text-ira-charcoal mb-1">
                    {step.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-ira-gold uppercase tracking-wider block mb-3">
                    {step.subtitle}
                  </span>

                  <p className="text-xs text-ira-grey-warm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-ira-border-light/70 text-[10px] text-ira-grey-light uppercase tracking-widest font-semibold">
                  Milestone Phase {step.step}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

