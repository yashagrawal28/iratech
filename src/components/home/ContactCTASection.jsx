import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { COMPANY_INFO } from '../../data/companyInfo';

export default function ContactCTASection() {
  return (
    <section className="py-20 sm:py-28 bg-ira-charcoal text-white relative overflow-hidden">
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-ira-gold/15 blur-[120px] rounded-full pointer-events-none" />

      <Container size="wide" className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="gold" icon={Sparkles} className="mb-6">
            Ready to Accelerate Growth?
          </Badge>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            Let’s Build Technology That Actually Works For Your Business.
          </h2>

          <p className="text-base sm:text-lg text-ira-grey-light leading-relaxed max-w-2xl mx-auto mb-10">
            Whether you are modernizing legacy infrastructure, launching an e-commerce platform, or automating manual workflows, our architecture team is ready to consult.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              to="#contact"
              variant="primary"
              size="lg"
              icon={ArrowRight}
              className="w-full sm:w-auto"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Request a Free Consultation
            </Button>
            <Button
              to="/portfolio"
              variant="darkOutline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Review Architecture Concepts
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-ira-grey-light pt-8 border-t border-ira-border-dark/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-ira-gold" />
              <span>Direct Architect Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-ira-gold" />
              <span>24-Hour Response Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-ira-gold" />
              <span>India & Global Operations</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

