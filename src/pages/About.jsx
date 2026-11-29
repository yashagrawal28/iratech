import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { COMPANY_INFO } from '../data/companyInfo';
import {
  Target,
  Compass,
  Award,
  ShieldCheck,
  Code2,
  Globe2,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Search,
  PenTool,
  Terminal,
  CheckCheck,
  Rocket,
  CheckCircle2,
} from 'lucide-react';

export default function About() {
  const PROCESS_STEPS = [
    {
      step: '01',
      icon: Search,
      title: 'Discovery & Boundary Scoping',
      desc: 'We audit your current technology stack, identify operational bottlenecks, and formulate a clear technical specification with defined deliverables.',
    },
    {
      step: '02',
      icon: PenTool,
      title: 'Design System & Prototyping',
      desc: 'We construct bespoke UI components, fluid typography scales, and interactive wireframes adhering to minimal luxury aesthetics.',
    },
    {
      step: '03',
      icon: Terminal,
      title: 'Full-Stack Engineering',
      desc: 'Clean, modular development using React 18, Vite, and robust APIs. No templates or third-party page builders.',
    },
    {
      step: '04',
      icon: CheckCheck,
      title: 'Performance & Security Audits',
      desc: 'Rigorous testing covering sub-second load times, WCAG 2.1 AA accessibility contrast, and cross-browser stress benchmarks.',
    },
    {
      step: '05',
      icon: Rocket,
      title: 'Deployment & Code Handover',
      desc: 'Zero proprietary lock-in. Full repository access and 100% intellectual property transfer to your organization.',
    },
  ];

  return (
    <div className="pb-20">
      <SEO
        title="About Us — Premium Technology Agency"
        description="Learn about IRA TECH's mission, vision, brand promise, and engineering approach. We build high-performance web applications, CRM solutions, and business automation."
      />

      {/* Hero: Brand Introduction */}
      <section className="pt-16 pb-20 sm:pt-20 sm:pb-28 bg-ira-white-warm border-b border-ira-border-light relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-ira-gold/10 blur-[120px] rounded-full pointer-events-none" />

        <Container size="default" className="relative z-10 text-center">
          <Badge variant="gold" icon={Sparkles} className="mb-5">
            About IRA TECH
          </Badge>

          <h1 className="heading-display-1 text-ira-charcoal max-w-4xl mx-auto mb-6">
            Engineering Digital Architecture Built for Real Business Growth.
          </h1>

          <p className="text-body-lead max-w-3xl mx-auto mb-10">
            IRA TECH is a premium technology agency positioned to serve ambitious businesses in India and across international markets. We combine architectural engineering rigor with understated luxury design to build digital experiences that deliver measurable operational leverage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/services" variant="primary" size="lg" icon={ArrowRight}>
              Explore Our Services
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              Start a Conversation
            </Button>
          </div>
        </Container>
      </section>

      {/* Mission, Vision & Brand Promise */}
      <Section spacing="default" theme="pure">
        <SectionHeader
          badge="Foundational Pillars"
          title="Guided by Purpose and Technical Integrity"
          subtitle="Our core tenets define every line of code we write and every interface we craft for our clients."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission */}
          <Card className="flex flex-col justify-between p-8" hoverEffect>
            <div>
              <div className="w-12 h-12 rounded-xl bg-ira-gold/10 border border-ira-gold/25 text-ira-gold flex items-center justify-center mb-6">
                <Target className="w-6 h-6 stroke-[1.8]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-ira-gold block mb-2">
                Our Mission
              </span>
              <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-4">
                Empowering Scalable Growth
              </h3>
              <p className="text-sm text-ira-grey-warm leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-ira-border-light text-xs text-ira-charcoal font-semibold">
              Measurable Business Value
            </div>
          </Card>

          {/* Vision */}
          <Card className="flex flex-col justify-between p-8" hoverEffect>
            <div>
              <div className="w-12 h-12 rounded-xl bg-ira-charcoal text-white flex items-center justify-center mb-6 shadow-sm">
                <Compass className="w-6 h-6 stroke-[1.8] text-ira-gold" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-ira-gold block mb-2">
                Our Vision
              </span>
              <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-4">
                Global Technology Trust
              </h3>
              <p className="text-sm text-ira-grey-warm leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-ira-border-light text-xs text-ira-charcoal font-semibold">
              India & International Delivery
            </div>
          </Card>

          {/* Brand Promise */}
          <Card className="flex flex-col justify-between p-8" hoverEffect>
            <div>
              <div className="w-12 h-12 rounded-xl bg-ira-gold/10 border border-ira-gold/25 text-ira-gold flex items-center justify-center mb-6">
                <Award className="w-6 h-6 stroke-[1.8]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-ira-gold block mb-2">
                Our Brand Promise
              </span>
              <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-4">
                Technology That Works
              </h3>
              <p className="text-sm text-ira-grey-warm leading-relaxed">
                <em>"{COMPANY_INFO.promise}"</em> We build software that simplifies operations, solves real bottlenecks, and stands up to peak enterprise demand without recurring licensing overhead.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-ira-border-light text-xs text-ira-charcoal font-semibold">
              Reliability Guaranteed
            </div>
          </Card>
        </div>
      </Section>

      {/* Our Approach */}
      <Section spacing="default" theme="warm">
        <SectionHeader
          badge="Engineering Philosophy"
          title="Our Approach to Modern Digital Execution"
          subtitle="We discard the bloated agency playbook in favor of technical rigor, transparent architecture, and bespoke craftsmanship."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <div className="p-8 rounded-luxury bg-white border border-ira-border-light shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-ira-charcoal">
                Architecture-First Engineering
              </h3>
            </div>
            <p className="text-sm text-ira-grey-warm leading-relaxed mb-4">
              We never use slow, off-the-shelf templates or restrictive third-party website builders. Every system is custom engineered using modern JavaScript, React 18, and Vite, ensuring sub-second load times and modular scalability.
            </p>
            <ul className="space-y-2 text-xs text-ira-charcoal">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Zero bloated dependencies or superfluous plugins</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Modular React components with reusable design tokens</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-luxury bg-white border border-ira-border-light shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-ira-charcoal">
                Dual-Market Competence
              </h3>
            </div>
            <p className="text-sm text-ira-grey-warm leading-relaxed mb-4">
              We build systems that operate seamlessly across geographic borders. Our architectures naturally handle Indian domestic requirements (like UPI and GST compliance) alongside global international standards (E.164 phone formats and multi-currency checkouts).
            </p>
            <ul className="space-y-2 text-xs text-ira-charcoal">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Universal E.164 telephone and international address formats</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Multi-region low-latency CDN deployment architectures</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-luxury bg-white border border-ira-border-light shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-ira-charcoal">
                Minimal Luxury Aesthetics
              </h3>
            </div>
            <p className="text-sm text-ira-grey-warm leading-relaxed mb-4">
              True elegance in technology is understated. We emphasize generous whitespace, clean Manrope headings, and restrained Champagne Gold accents that command authority without visual noise.
            </p>
            <ul className="space-y-2 text-xs text-ira-charcoal">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>WCAG 2.1 AA accessible contrast ratios across all viewports</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Purposeful Framer Motion micro-interactions without gratuitous clutter</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-luxury bg-white border border-ira-border-light shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-ira-charcoal">
                Complete IP & Code Ownership
              </h3>
            </div>
            <p className="text-sm text-ira-grey-warm leading-relaxed mb-4">
              You own your software. Upon project completion, 100% of the source code, design assets, and deployment scripts transfer entirely to your enterprise. No hidden royalties, no vendor lock-in.
            </p>
            <ul className="space-y-2 text-xs text-ira-charcoal">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Direct GitHub / GitLab repository handover with full Git history</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Comprehensive documentation and architectural handover manuals</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Development Process */}
      <Section spacing="default" theme="pure">
        <SectionHeader
          badge="Disciplined Execution"
          title="The IRA TECH 5-Step Development Process"
          subtitle="A predictable, milestones-driven lifecycle ensuring on-time delivery and enterprise-grade resilience."
          align="center"
          divider
        />

        <div className="space-y-6 max-w-4xl mx-auto">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="p-6 sm:p-8 rounded-luxury border border-ira-border-light bg-ira-white-warm flex flex-col sm:flex-row items-start sm:items-center gap-6 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <div className="w-14 h-14 rounded-xl bg-white border border-ira-gold/30 text-ira-gold flex items-center justify-center flex-shrink-0 shadow-sm font-mono font-extrabold text-xl">
                  {step.step}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-ira-gold" />
                    <h3 className="text-lg font-heading font-bold text-ira-charcoal">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-ira-grey-warm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* CTA Section */}
      <Section spacing="default" theme="dark">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="gold" className="mb-4">
            Partner With Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-6">
            Ready to Build Digital Experiences That Move Your Business Forward?
          </h2>
          <p className="text-base text-ira-grey-light leading-relaxed mb-8">
            Consult directly with our technology architects. We evaluate your business requirements and formulate an actionable roadmap.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Schedule an Architecture Consultation
            </Button>
            <Button to="/portfolio" variant="darkOutline" size="lg">
              Explore Our Portfolio
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
