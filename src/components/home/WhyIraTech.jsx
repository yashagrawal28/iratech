import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Globe2, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import Container from '../common/Container';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';

const REASONS = [
  {
    icon: Code2,
    title: 'Custom Engineering, Never Templates',
    description: 'We do not compromise on off-the-shelf templates or bloated site-builders. Every application is engineered from the ground up using React, modular components, and optimized design tokens.',
    accent: 'Tailored Architecture',
  },
  {
    icon: Globe2,
    title: 'Dual-Market Architecture',
    description: 'Bespoke infrastructure tailored for both Indian domestic growth and global international scaling—complete with E.164 international phone formats, multi-currency flows, and low-latency CDNs.',
    accent: 'India & Worldwide',
  },
  {
    icon: Sparkles,
    title: 'Minimal Luxury Interface Design',
    description: 'We believe premium technology speaks through restraint. Generous whitespace, refined Manrope typography, and purposeful micro-interactions that elevate brand stature.',
    accent: 'Understated Elegance',
  },
  {
    icon: ShieldCheck,
    title: '100% Code & Asset Ownership',
    description: 'Complete intellectual property rights transfer to your company upon milestone completion. No ongoing licensing penalties, no proprietary lock-in, and full auditability.',
    accent: 'Client IP Transfer',
  },
];

export default function WhyIraTech() {
  return (
    <section className="py-20 sm:py-28 bg-ira-white-warm relative overflow-hidden">
      <Container size="wide">
        <SectionHeader
          badge="The IRA TECH Standard"
          badgeIcon={Award}
          title="Why Leading Businesses Choose IRA TECH"
          subtitle="We combine architectural discipline with luxury design sensibilities, building digital systems that perform reliably under enterprise pressure."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-luxury border border-ira-border-light p-8 shadow-luxury hover:shadow-luxury-hover hover:border-ira-gold/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-ira-gold/10 border border-ira-gold/20 text-ira-gold flex items-center justify-center">
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-gold bg-ira-gold/10 px-3 py-1 rounded-full">
                      {reason.accent}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-3">
                    {reason.title}
                  </h3>

                  <p className="text-sm text-ira-grey-warm leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-ira-border-light flex items-center gap-2 text-xs text-ira-charcoal font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Verified engineering baseline</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

