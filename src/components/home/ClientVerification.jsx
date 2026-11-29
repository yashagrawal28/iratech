import React from 'react';
import { ShieldCheck, CheckCircle2, Lock, FileCode2 } from 'lucide-react';
import Container from '../common/Container';
import Badge from '../common/Badge';

export default function ClientVerification() {
  return (
    <section className="py-16 sm:py-20 bg-ira-white-warm border-b border-ira-border-light relative overflow-hidden">
      <Container size="narrow">
        <div className="bg-white rounded-2xl border border-ira-border-light p-8 sm:p-12 shadow-luxury text-center relative overflow-hidden">
          {/* Subtle gold accent top rim */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-ira-gold to-transparent" />

          <div className="inline-block mb-4">
            <Badge variant="gold" icon={ShieldCheck}>
              Integrity & Governance Standard
            </Badge>
          </div>

          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-ira-charcoal mb-4">
            Truth-in-Presentation Guarantee
          </h2>

          <p className="text-sm sm:text-base text-ira-grey-warm leading-relaxed max-w-2xl mx-auto mb-8">
            In strict compliance with our corporate governance rules, IRA TECH does not publish synthetic reviews, fabricated customer quotes, or unverified partner badges. Client endorsements are published solely upon formal authorization following verified commercial milestones.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-ira-border-light text-left">
            <div className="p-4 rounded-xl bg-ira-white-warm/80 border border-ira-border-light">
              <div className="flex items-center gap-2 text-ira-charcoal font-heading font-bold text-xs mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Zero Fabrications</span>
              </div>
              <p className="text-[11px] text-ira-grey-warm leading-relaxed">
                All demonstration work is explicitly identified and never masked as live client projects.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-ira-white-warm/80 border border-ira-border-light">
              <div className="flex items-center gap-2 text-ira-charcoal font-heading font-bold text-xs mb-1">
                <Lock className="w-4 h-4 text-ira-gold flex-shrink-0" />
                <span>NDA & Confidentiality</span>
              </div>
              <p className="text-[11px] text-ira-grey-warm leading-relaxed">
                Enterprise client architectures remain strictly confidential under mutual NDA provisions.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-ira-white-warm/80 border border-ira-border-light">
              <div className="flex items-center gap-2 text-ira-charcoal font-heading font-bold text-xs mb-1">
                <FileCode2 className="w-4 h-4 text-ira-charcoal flex-shrink-0" />
                <span>Verifiable Code</span>
              </div>
              <p className="text-[11px] text-ira-grey-warm leading-relaxed">
                Our capability is proven through clean repositories, predictable SLAs, and zero vendor lock-in.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

