import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import {
  Layers,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Code2,
  Check,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';

const CATEGORIES = [
  'All Concepts',
  'Web Development',
  'CRM Solutions',
  'E-commerce Solutions',
  'Business Automation',
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All Concepts');
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const filteredProjects =
    activeCategory === 'All Concepts'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const toggleExpand = (id) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  return (
    <div className="pb-20">
      <SEO
        title="Portfolio & Demonstration Architecture — Selected Work"
        description="Explore IRA TECH's demonstration architecture gallery. In accordance with brand transparency guidelines, all prototypes are clearly labeled with verified technical outcomes."
      />

      {/* Hero Header */}
      <section className="pt-16 pb-20 sm:pt-20 sm:pb-28 bg-ira-white-warm border-b border-ira-border-light relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-ira-gold/10 blur-[130px] rounded-full pointer-events-none" />

        <Container size="default" className="relative z-10 text-center">
          <Badge variant="gold" icon={Sparkles} className="mb-5">
            Architecture Showcase
          </Badge>

          <h1 className="heading-display-1 text-ira-charcoal max-w-4xl mx-auto mb-6">
            Demonstration Architecture Built for Growth.
          </h1>

          <p className="text-body-lead max-w-3xl mx-auto mb-10">
            Explore our engineering patterns and interface craftsmanship. In strict accordance with brand truth guidelines, all conceptual prototypes and sample workflows are explicitly identified as demonstration concepts with verified technical outcomes.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold px-4 py-2.5 rounded-lg border transition-all ${
                  activeCategory === cat
                    ? 'bg-ira-charcoal text-white border-ira-charcoal shadow-sm'
                    : 'bg-white text-ira-grey-warm border-ira-border-light hover:border-ira-gold hover:text-ira-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Projects Gallery */}
      <Section spacing="default" theme="pure">
        <div className="space-y-10 max-w-5xl mx-auto">
          {filteredProjects.map((project, index) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-ira-border-light bg-white overflow-hidden shadow-luxury transition-all duration-300 hover:border-ira-gold/50"
              >
                {/* Project Header Bar */}
                <div className="p-7 sm:p-9 border-b border-ira-border-light/80 bg-gradient-to-r from-white via-ira-white-warm/40 to-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <Badge variant="gold" size="sm" icon={ShieldCheck}>
                        {project.tag}
                      </Badge>
                      <span className="text-xs font-bold uppercase tracking-wider text-ira-grey-warm">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-ira-charcoal">
                      {project.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(project.id)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ira-gold bg-ira-gold/10 hover:bg-ira-gold hover:text-white px-4 py-2.5 rounded-lg border border-ira-gold/30 transition-all self-start md:self-auto cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? 'Hide Architecture Specs' : 'Inspect Architecture'}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Project Summary Body */}
                <div className="p-7 sm:p-9 space-y-6">
                  <p className="text-body-lead leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-grey-warm block mb-2.5">
                      Implemented Technology Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono font-medium bg-ira-white-warm px-3 py-1 rounded-md border border-ira-border-light text-ira-charcoal"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Deep Technical Section */}
                  {isExpanded && (
                    <div className="pt-8 mt-6 border-t border-ira-border-light space-y-8 animate-in fade-in duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Business Problem */}
                        <div className="p-6 rounded-xl bg-ira-white-warm border border-ira-border-light">
                          <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-red-700 mb-3 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span>Business Problem & Bottleneck</span>
                          </h3>
                          <p className="text-xs text-ira-charcoal leading-relaxed">
                            {project.businessProblem}
                          </p>
                        </div>

                        {/* Implemented Solution */}
                        <div className="p-6 rounded-xl bg-ira-white-warm border border-ira-border-light">
                          <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-ira-gold mb-3 flex items-center gap-2">
                            <Code2 className="w-4 h-4 text-ira-gold" />
                            <span>Implemented Solution & Architecture</span>
                          </h3>
                          <p className="text-xs text-ira-charcoal leading-relaxed">
                            {project.implementedSolution}
                          </p>
                        </div>
                      </div>

                      {/* Verified Outcomes Only */}
                      <div className="p-6 rounded-xl bg-white border border-ira-gold/30 shadow-sm">
                        <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-ira-charcoal mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Verified Technical Performance Outcomes (Non-Fabricated Metrics)</span>
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.verifiedOutcomes.map((outcome, oIdx) => (
                            <div
                              key={oIdx}
                              className="flex items-start gap-2.5 text-xs text-ira-charcoal font-medium"
                            >
                              <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                              <span>{outcome}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <Button
                          to="/contact"
                          variant="primary"
                          size="sm"
                          icon={ArrowUpRight}
                        >
                          Request Similar Custom Architecture
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Compliance Standard Banner */}
      <Section spacing="default" theme="warm">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-ira-border-light p-8 sm:p-10 shadow-sm text-center">
          <Badge variant="gold" icon={ShieldCheck} className="mb-4">
            Truth in Engineering
          </Badge>
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-ira-charcoal mb-3">
            Strict Anti-Fabrication Transparency Policy
          </h2>
          <p className="text-sm text-ira-grey-warm leading-relaxed max-w-2xl mx-auto">
            We hold ourselves to absolute truth in presentation. Every case concept above is built and stress-tested by our engineering team to demonstrate architecture patterns without inventing false customer testimonials, unearned awards, or synthetic revenue statistics.
          </p>
        </div>
      </Section>

      {/* CTA Footer */}
      <Section spacing="default" theme="dark">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="gold" className="mb-4">
            Start Your Project
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-6">
            Ready to Build a Production-Grade Platform?
          </h2>
          <p className="text-base text-ira-grey-light leading-relaxed mb-8">
            Let’s discuss your operational goals, integration requirements, and timeline. Our technical architects are prepared to deliver.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Schedule Technical Consultation
            </Button>
            <Button to="/services" variant="darkOutline" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
