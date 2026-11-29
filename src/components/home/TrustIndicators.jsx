import React from 'react';
import Container from '../common/Container';
import { Shield, Zap, Lock, Code2, Globe2 } from 'lucide-react';

const TRUST_METRICS = [
  {
    icon: Code2,
    title: 'Modern Architecture',
    subtitle: 'React 18, Vite & Tailwind CSS',
    detail: 'Clean modular component design',
  },
  {
    icon: Globe2,
    title: 'Dual-Market Ready',
    subtitle: 'India & International Focus',
    detail: 'E.164 phone & multi-currency architecture',
  },
  {
    icon: Zap,
    title: 'High-Performance SLAs',
    subtitle: 'Sub-Second Interactions',
    detail: 'Optimized bundle size & edge caching',
  },
  {
    icon: Shield,
    title: 'Code Ownership',
    subtitle: '100% Client IP Transfer',
    detail: 'Zero proprietary lock-in or licensing debt',
  },
];

export default function TrustIndicators() {
  return (
    <section className="py-10 bg-white border-y border-ira-border-light relative overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_METRICS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 p-4 rounded-xl transition-colors duration-200 hover:bg-ira-white-warm/60 group"
              >
                <div className="w-11 h-11 rounded-lg bg-ira-gold/10 border border-ira-gold/20 text-ira-gold flex items-center justify-center flex-shrink-0 group-hover:bg-ira-gold group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-ira-charcoal mb-0.5">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-ira-gold mb-0.5">
                    {item.subtitle}
                  </p>
                  <p className="text-[11px] text-ira-grey-warm">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

