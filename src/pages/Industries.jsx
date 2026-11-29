import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { INDUSTRIES_DETAILED } from '../data/industriesData';
import {
  Building2,
  HeartPulse,
  GraduationCap,
  Truck,
  ShoppingCart,
  Briefcase,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  Building2: Building2,
  HeartPulse: HeartPulse,
  GraduationCap: GraduationCap,
  Truck: Truck,
  ShoppingCart: ShoppingCart,
  Briefcase: Briefcase,
};

export default function Industries() {
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  const filteredIndustries =
    selectedIndustry === 'all'
      ? INDUSTRIES_DETAILED
      : INDUSTRIES_DETAILED.filter((i) => i.id === selectedIndustry);

  return (
    <div className="pb-20">
      <SEO
        title="Industries We Serve — Real Estate, Healthcare, Education & Logistics"
        description="IRA TECH builds domain-specific software architecture for Real Estate, Healthcare, Education, Logistics, Retail, and Professional Services."
      />

      {/* Hero Header */}
      <section className="pt-16 pb-20 sm:pt-20 sm:pb-28 bg-ira-white-warm border-b border-ira-border-light relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-ira-gold/10 blur-[130px] rounded-full pointer-events-none" />

        <Container size="default" className="relative z-10 text-center">
          <Badge variant="gold" icon={Sparkles} className="mb-5">
            Industry Domain Mastery
          </Badge>

          <h1 className="heading-display-1 text-ira-charcoal max-w-4xl mx-auto mb-6">
            Domain-Specific Architecture Engineered for Critical Scale.
          </h1>

          <p className="text-body-lead max-w-3xl mx-auto mb-10">
            Every sector faces unique regulatory criteria, transaction flows, and operational bottlenecks. We tailor software architectures to the exact operational realities of 6 foundational industries.
          </p>

          {/* Industry Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => setSelectedIndustry('all')}
              className={`text-xs font-semibold px-4 py-2 rounded-lg border transition-all ${
                selectedIndustry === 'all'
                  ? 'bg-ira-charcoal text-white border-ira-charcoal shadow-sm'
                  : 'bg-white text-ira-grey-warm border-ira-border-light hover:border-ira-gold hover:text-ira-charcoal'
              }`}
            >
              All 6 Industries
            </button>

            {INDUSTRIES_DETAILED.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.id)}
                className={`text-xs font-semibold px-4 py-2 rounded-lg border transition-all ${
                  selectedIndustry === ind.id
                    ? 'bg-ira-gold text-white border-ira-gold shadow-sm'
                    : 'bg-white text-ira-grey-warm border-ira-border-light hover:border-ira-gold hover:text-ira-charcoal'
                }`}
              >
                {ind.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries Grid */}
      <Section spacing="default" theme="pure">
        <div className="space-y-12 sm:space-y-16">
          {filteredIndustries.map((ind, index) => {
            const Icon = ICON_MAP[ind.icon] || Building2;

            return (
              <div
                key={ind.id}
                id={ind.id}
                className="scroll-mt-28 rounded-2xl border border-ira-border-light bg-ira-white-warm p-8 sm:p-12 lg:p-14 shadow-luxury transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-ira-border-light mb-8">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-white border border-ira-gold/30 text-ira-gold flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Icon className="w-7 h-7 stroke-[1.8]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-ira-gold block mb-1">
                        {ind.tagline}
                      </span>
                      <h2 className="heading-section-2 text-ira-charcoal">
                        {ind.title}
                      </h2>
                    </div>
                  </div>

                  <Button
                    to={`/contact?industry=${ind.id}`}
                    variant="primary"
                    size="md"
                    icon={ArrowUpRight}
                    className="self-start lg:self-auto"
                  >
                    Consult for {ind.title.split('&')[0].trim()}
                  </Button>
                </div>

                <p className="text-body-lead leading-relaxed mb-10 max-w-4xl">
                  {ind.overview}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Challenges Column */}
                  <div className="p-6 rounded-xl bg-white border border-ira-border-light shadow-sm">
                    <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-red-700 mb-4 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <span>Operational Friction Points</span>
                    </h3>
                    <ul className="space-y-3">
                      {ind.challenges.map((ch, idx) => (
                        <li key={idx} className="text-xs text-ira-grey-warm leading-relaxed flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-1.5" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions Column */}
                  <div className="p-6 rounded-xl bg-white border border-ira-border-light shadow-sm">
                    <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-ira-gold mb-4 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-ira-gold" />
                      <span>IRA TECH Tailored Architecture</span>
                    </h3>
                    <ul className="space-y-3">
                      {ind.solutions.map((sol, idx) => (
                        <li key={idx} className="text-xs text-ira-charcoal font-medium leading-relaxed flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Capabilities Column */}
                  <div className="p-6 rounded-xl bg-white border border-ira-border-light shadow-sm">
                    <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-ira-charcoal mb-4 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-ira-gold" />
                      <span>Domain Capabilities</span>
                    </h3>
                    <ul className="space-y-2.5">
                      {ind.capabilities.map((cap, idx) => (
                        <li key={idx} className="text-xs text-ira-charcoal font-medium flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-ira-gold flex-shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Cross-Industry Technology Standards */}
      <Section spacing="default" theme="warm">
        <SectionHeader
          badge="Universal Guarantees"
          title="Engineered for Strict Enterprise Compliance"
          subtitle="Regardless of industry, all IRA TECH solutions inherit our core architectural principles."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card className="p-6">
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              Data Sovereignty & Encryption
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Strict compliance with domestic Indian data storage guidelines and international GDPR privacy standards.
            </p>
          </Card>

          <Card className="p-6">
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              Universal E.164 Phone Format
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Standardized international customer phone validation preventing communication drop-offs.
            </p>
          </Card>

          <Card className="p-6">
            <h4 className="font-heading font-bold text-base text-ira-charcoal mb-2">
              100% Client Code Ownership
            </h4>
            <p className="text-xs text-ira-grey-warm leading-relaxed">
              Full repository handover upon sign-off with zero ongoing vendor lock-in or recurring per-seat licensing.
            </p>
          </Card>
        </div>
      </Section>

      {/* CTA Footer */}
      <Section spacing="default" theme="dark">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="gold" className="mb-4">
            Domain Architecture
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-6">
            Need an Architecture Built Specifically for Your Industry?
          </h2>
          <p className="text-base text-ira-grey-light leading-relaxed mb-8">
            Our engineers understand the specific friction points of your vertical. Schedule a technical discovery session today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Schedule Industry Discovery
            </Button>
            <Button to="/services" variant="darkOutline" size="lg">
              Explore Core Services
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
