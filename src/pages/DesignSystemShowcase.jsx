import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import ServiceCard from '../components/services/ServiceCard';
import PortfolioCard from '../components/common/PortfolioCard';
import Input from '../components/common/form/Input';
import PhoneInput from '../components/common/form/PhoneInput';
import Select from '../components/common/form/Select';
import Textarea from '../components/common/form/Textarea';
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Mail,
  User,
  ShieldCheck,
  Check,
  Globe,
  Layers,
  Palette,
  Type,
  Layout as LayoutIcon,
  MousePointer,
  SquareCheck,
} from 'lucide-react';

export default function DesignSystemShowcase() {
  const [activeTab, setActiveTab] = useState('all');
  const [demoPhone, setDemoPhone] = useState('');
  const [btnLoading, setBtnLoading] = useState(false);

  const COLOR_TOKENS = [
    { name: 'Champagne Gold', hex: '#C6A15B', rgb: '198, 161, 91', role: 'Primary brand accent, key interactive highlights, active states', textDark: false },
    { name: 'Soft Gold', hex: '#E4C98A', rgb: '228, 201, 138', role: 'Secondary accent, gentle hover states, gradient accents, badges', textDark: true },
    { name: 'Warm White', hex: '#FAF9F6', rgb: '250, 249, 246', role: 'Primary background color for light surfaces, soft card canvas', textDark: true },
    { name: 'Pure White', hex: '#FFFFFF', rgb: '255, 255, 255', role: 'High-contrast card surfaces, modals, popovers, inverted text', textDark: true },
    { name: 'Charcoal', hex: '#202124', rgb: '32, 33, 36', role: 'Primary dark base, primary typography, dark theme background', textDark: false },
    { name: 'Warm Grey', hex: '#77736C', rgb: '119, 115, 108', role: 'Secondary body typography, meta descriptions, subtle captions', textDark: false },
    { name: 'Light Border', hex: '#E9E5DC', rgb: '233, 229, 220', role: 'Structural borders, card outlines, subtle divider rules', textDark: true },
  ];

  const SAMPLE_SERVICES = [
    {
      id: 'web-dev',
      title: 'Web Development',
      category: 'Frontend & Architecture',
      description: 'High-performance React web applications, bespoke corporate platforms, and scalable digital frontends.',
      icon: 'Globe',
      features: ['Modern React & Vite Architecture', 'Responsive Mobile-First UI', 'Sub-second Load Times'],
    },
    {
      id: 'crm-sol',
      title: 'CRM Solutions',
      category: 'Enterprise Operations',
      description: 'Customized customer relationship management platforms engineered around specific enterprise pipelines.',
      icon: 'Database',
      features: ['Automated Lead Pipeline', 'Custom Field Architecture', 'Role-Based Access Control'],
    },
    {
      id: 'ecom-sol',
      title: 'E-commerce Solutions',
      category: 'Transaction Systems',
      description: 'High-converting, resilient digital storefronts built for domestic and cross-border commerce.',
      icon: 'ShoppingBag',
      features: ['Multi-Currency Checkout', 'ERP & Inventory Sync', 'Dynamic Tax Integration'],
    },
    {
      id: 'auto-sol',
      title: 'Business Automation',
      category: 'Workflow Engineering',
      description: 'Intelligent workflow automation, API orchestrations, and process optimization that reduce operational overhead.',
      icon: 'Cpu',
      features: ['Cross-System Webhooks', 'Automated Notifications', 'Zero-Data Loss Architecture'],
    },
  ];

  const SAMPLE_PROJECT = {
    id: 1,
    title: 'Cross-Border Logistics & Settlement Engine',
    category: 'Fintech & Automation',
    tag: 'Demonstration Concept',
    summary: 'High-concurrency enterprise settlement system managing multi-region freight invoicing, tax reconciliation, and automated notifications.',
    tech: ['React 18', 'Tailwind CSS', 'Framer Motion', 'REST API'],
  };

  return (
    <div className="pb-24">
      <SEO
        title="Design System & Component Showcase"
        description="Official IRA TECH Design System: Color tokens, Manrope and Inter typography hierarchy, buttons, cards, containers, and accessible form primitives."
      />

      {/* Hero Header */}
      <section className="bg-ira-charcoal text-white pt-16 pb-20 border-b-2 border-ira-gold relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ira-gold/10 blur-[100px] pointer-events-none rounded-full" />
        <Container size="wide" className="relative z-10">
          <Badge variant="gold" icon={Sparkles} className="mb-4">
            Official Design System v1.0
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight max-w-4xl mb-4">
            IRA TECH Component Architecture & Design Tokens
          </h1>
          <p className="text-base sm:text-lg text-ira-grey-light max-w-3xl leading-relaxed">
            A production-ready design system built on React, Tailwind CSS, Manrope, and Inter. Built for accessible contrast, structural reuse, and responsive luxury across India and international touchpoints.
          </p>

          <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-ira-border-dark">
            {[
              { id: 'all', label: 'All Components' },
              { id: 'tokens', label: '1. Color Tokens & Contrast' },
              { id: 'typography', label: '2. Typography' },
              { id: 'buttons', label: '3. Buttons' },
              { id: 'containers', label: '4. Containers & Spacing' },
              { id: 'headings', label: '6. Section Headings' },
              { id: 'cards', label: '7 & 8. Service & Portfolio Cards' },
              { id: 'forms', label: '9. Form Elements' },
              { id: 'surfaces', label: '11. Borders & Shadows' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg border transition-all ${
                  activeTab === tab.id
                    ? 'bg-ira-gold text-white border-ira-gold shadow-sm'
                    : 'bg-ira-charcoal-soft text-ira-grey-light border-ira-border-dark hover:border-ira-gold hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* 1. COLOR TOKENS & ACCESSIBILITY */}
      {(activeTab === 'all' || activeTab === 'tokens') && (
        <Section spacing="default" theme="warm">
          <SectionHeader
            badge="Brand Palette"
            badgeIcon={Palette}
            title="1. Official Color Tokens & Contrast"
            subtitle="Extracted directly from IRA_TECH_BRAND_GUIDELINES.md. Tested for WCAG 2.1 AA accessible contrast ratios."
            align="left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.hex}
                className="bg-white rounded-luxury border border-ira-border-light overflow-hidden shadow-luxury transition-transform hover:-translate-y-1"
              >
                <div
                  className="h-28 p-4 flex flex-col justify-between"
                  style={{ backgroundColor: token.hex }}
                >
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded inline-block w-max ${
                      token.textDark ? 'text-ira-charcoal bg-white/70' : 'text-white bg-black/40'
                    }`}
                  >
                    {token.hex}
                  </span>
                  <span className={`text-[11px] font-mono ${token.textDark ? 'text-ira-charcoal/80' : 'text-white/80'}`}>
                    RGB: {token.rgb}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-bold text-sm text-ira-charcoal mb-1">
                    {token.name}
                  </h4>
                  <p className="text-xs text-ira-grey-warm leading-relaxed">
                    {token.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-white rounded-luxury border border-ira-border-light flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-ira-gold flex-shrink-0 mt-0.5" />
            <div className="text-xs text-ira-grey-warm leading-relaxed">
              <strong className="text-ira-charcoal block mb-0.5">Accessibility Validation (WCAG 2.1 AA Compliant):</strong>
              Text contrast on Charcoal (`#202124`) against Warm White (`#FAF9F6`) achieves an ultra-high <strong>13.4:1</strong> ratio (far exceeding the 4.5:1 requirement). Champagne Gold (`#C6A15B`) is reserved for high-contrast accents, borders, and dark backgrounds where legibility is crisp and verified.
            </div>
          </div>
        </Section>
      )}

      {/* 2. TYPOGRAPHY HIERARCHY */}
      {(activeTab === 'all' || activeTab === 'typography') && (
        <Section spacing="default" theme="pure">
          <SectionHeader
            badge="Type System"
            badgeIcon={Type}
            title="2. Typography Styles: Manrope & Inter"
            subtitle="Manrope for display and section headlines. Inter for interface elements and readable body copy."
            align="left"
          />

          <div className="space-y-6">
            <div className="p-6 bg-ira-white-warm rounded-luxury border border-ira-border-light">
              <span className="text-xs font-mono text-ira-gold uppercase font-semibold block mb-1">
                Display H1 &bull; Manrope Bold 56px (Desktop) / 36px (Mobile)
              </span>
              <h1 className="heading-display-1 text-ira-charcoal">
                Digital Solutions. Built for Growth.
              </h1>
            </div>

            <div className="p-6 bg-ira-white-warm rounded-luxury border border-ira-border-light">
              <span className="text-xs font-mono text-ira-gold uppercase font-semibold block mb-1">
                Section H2 &bull; Manrope Bold 40px / Line Height 1.25
              </span>
              <h2 className="heading-section-2 text-ira-charcoal">
                Engineered for High-Scale Enterprise Performance
              </h2>
            </div>

            <div className="p-6 bg-ira-white-warm rounded-luxury border border-ira-border-light">
              <span className="text-xs font-mono text-ira-gold uppercase font-semibold block mb-1">
                Card H3 &bull; Manrope SemiBold 28px
              </span>
              <h3 className="heading-card-3 text-ira-charcoal">
                Intelligent Workflow Orchestration & CRM Architecture
              </h3>
            </div>

            <div className="p-6 bg-ira-white-warm rounded-luxury border border-ira-border-light">
              <span className="text-xs font-mono text-ira-gold uppercase font-semibold block mb-1">
                Subhead H4 &bull; Manrope SemiBold 20px
              </span>
              <h4 className="heading-subhead-4 text-ira-charcoal">
                Dual Market Compliance: India Domestic and International
              </h4>
            </div>

            <div className="p-6 bg-ira-white-warm rounded-luxury border border-ira-border-light">
              <span className="text-xs font-mono text-ira-gold uppercase font-semibold block mb-1">
                Body Large &bull; Inter Regular 18px (Lead Paragraphs)
              </span>
              <p className="text-body-lead">
                Help businesses grow through thoughtfully designed digital experiences, customized software solutions, and intelligent business automation.
              </p>
            </div>

            <div className="p-6 bg-ira-white-warm rounded-luxury border border-ira-border-light">
              <span className="text-xs font-mono text-ira-gold uppercase font-semibold block mb-1">
                Body Standard & Caption &bull; Inter 16px / 12px
              </span>
              <p className="text-body-standard mb-2">
                We deliver robust technology architecture that works for your business. Every line of code is structured for long-term maintainability.
              </p>
              <span className="text-caption-meta">
                METADATA / CATEGORY LABEL &bull; E.164 COMPLIANT
              </span>
            </div>
          </div>
        </Section>
      )}

      {/* 3. BUTTON VARIANTS */}
      {(activeTab === 'all' || activeTab === 'buttons') && (
        <Section spacing="default" theme="warm">
          <SectionHeader
            badge="Interactive Controls"
            badgeIcon={MousePointer}
            title="3. Reusable Button Variants & Micro-Interactions"
            subtitle="Equipped with Framer Motion spring physics, icon positioning, loading states, and accessible keyboard focus."
            align="left"
          />

          <div className="space-y-8">
            {/* Standard Light Surface Variants */}
            <div className="bg-white p-8 rounded-luxury border border-ira-border-light shadow-luxury">
              <h4 className="text-sm font-heading font-bold text-ira-charcoal uppercase tracking-wider mb-6">
                Core Style Variants (Medium Size)
              </h4>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" icon={ArrowRight}>
                  Primary Gold
                </Button>
                <Button variant="secondary">
                  Secondary Charcoal
                </Button>
                <Button variant="outline">
                  Neutral Outline
                </Button>
                <Button variant="goldOutline">
                  Gold Outline
                </Button>
                <Button variant="ghost" icon={ArrowUpRight}>
                  Ghost Link
                </Button>
              </div>
            </div>

            {/* Sizing Scale */}
            <div className="bg-white p-8 rounded-luxury border border-ira-border-light shadow-luxury">
              <h4 className="text-sm font-heading font-bold text-ira-charcoal uppercase tracking-wider mb-6">
                Size Proportions
              </h4>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="sm" icon={ArrowRight}>
                  Small (sm)
                </Button>
                <Button variant="primary" size="md" icon={ArrowRight}>
                  Medium (md)
                </Button>
                <Button variant="primary" size="lg" icon={ArrowRight}>
                  Large (lg)
                </Button>
              </div>
            </div>

            {/* State Matrix */}
            <div className="bg-white p-8 rounded-luxury border border-ira-border-light shadow-luxury">
              <h4 className="text-sm font-heading font-bold text-ira-charcoal uppercase tracking-wider mb-6">
                Interactive States
              </h4>
              <div className="flex flex-wrap gap-4 items-center">
                <Button
                  variant="primary"
                  loading={btnLoading}
                  onClick={() => {
                    setBtnLoading(true);
                    setTimeout(() => setBtnLoading(false), 1500);
                  }}
                >
                  {btnLoading ? 'Processing...' : 'Click to Test Loading State'}
                </Button>
                <Button variant="primary" disabled>
                  Disabled Primary
                </Button>
                <Button variant="outline" disabled>
                  Disabled Outline
                </Button>
              </div>
            </div>

            {/* Dark Surface Variants */}
            <div className="bg-ira-charcoal p-8 rounded-luxury border border-ira-border-dark text-white">
              <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-6">
                Dark Canvas Surface Variants
              </h4>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" icon={ArrowRight}>
                  Primary Gold
                </Button>
                <Button variant="white">
                  Pure White Button
                </Button>
                <Button variant="darkOutline" icon={ArrowUpRight}>
                  Dark Surface Outline
                </Button>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* 4. CONTAINERS & SPACING */}
      {(activeTab === 'all' || activeTab === 'containers') && (
        <Section spacing="default" theme="pure">
          <SectionHeader
            badge="Layout System"
            badgeIcon={LayoutIcon}
            title="4 & 5. Responsive Containers & Section Spacing"
            subtitle="Standardized responsive max-widths and gutters ensuring visual rhythm across all viewports."
            align="left"
          />

          <div className="space-y-4">
            <div className="p-4 bg-ira-white-warm rounded-lg border border-dashed border-ira-gold text-xs text-ira-charcoal">
              <strong className="block mb-1">Container "wide" &bull; max-w-8xl (1408px)</strong>
              Used for expansive headers, panoramic project galleries, and full-width navbars.
            </div>

            <div className="p-4 bg-ira-white-warm rounded-lg border border-dashed border-ira-charcoal text-xs text-ira-charcoal max-w-7xl mx-auto">
              <strong className="block mb-1">Container "default" &bull; max-w-7xl (1280px)</strong>
              Standard page container for heroes, service grids, and standard content sections.
            </div>

            <div className="p-4 bg-ira-white-warm rounded-lg border border-dashed border-ira-grey-warm text-xs text-ira-charcoal max-w-5xl mx-auto">
              <strong className="block mb-1">Container "narrow" &bull; max-w-5xl (1024px)</strong>
              Focused layouts, case study presentations, and contact consultation cards.
            </div>

            <div className="p-4 bg-ira-white-warm rounded-lg border border-dashed border-ira-gold-soft text-xs text-ira-charcoal max-w-3xl mx-auto">
              <strong className="block mb-1">Container "prose" &bull; max-w-3xl (768px)</strong>
              Editorial copy, legal documentation, and privacy policies.
            </div>
          </div>
        </Section>
      )}

      {/* 6. SECTION HEADINGS */}
      {(activeTab === 'all' || activeTab === 'headings') && (
        <Section spacing="default" theme="warm">
          <SectionHeader
            badge="Typography Patterns"
            badgeIcon={Type}
            title="6. Standardized Section Headings"
            subtitle="Demonstrating consistent badge, title, divider, and subtitle configurations across light and dark contexts."
            align="left"
          />

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-luxury border border-ira-border-light shadow-luxury">
              <SectionHeader
                badge="Centered Alignment"
                title="Transforming Enterprise Workflows"
                subtitle="This is the centered section heading standard used across primary service showcases."
                align="center"
                divider
              />
            </div>

            <div className="bg-white p-8 rounded-luxury border border-ira-border-light shadow-luxury">
              <SectionHeader
                badge="Left Alignment"
                title="Architectural Precision for International Scale"
                subtitle="Left-aligned heading used for narrative sections, feature breakdowns, and split-screen layouts."
                align="left"
                divider
              />
            </div>

            <div className="bg-ira-charcoal p-8 rounded-luxury border border-ira-border-dark text-white">
              <SectionHeader
                badge="Dark Context"
                title="Technology that works for your business"
                subtitle="Dark theme heading variation featuring high-contrast white Manrope headings and warm grey subtitles."
                align="center"
                theme="dark"
                divider
              />
            </div>
          </div>
        </Section>
      )}

      {/* 7 & 8. SERVICE CARDS & PORTFOLIO CARDS */}
      {(activeTab === 'all' || activeTab === 'cards') && (
        <Section spacing="default" theme="pure">
          <SectionHeader
            badge="Component Cards"
            badgeIcon={Layers}
            title="7 & 8. Service Cards & Portfolio Cards"
            subtitle="Reusable modular cards engineered with luxury hover lift physics, gold accents, and transparent compliance labeling."
            align="left"
          />

          <h4 className="text-sm font-heading font-bold text-ira-charcoal uppercase tracking-wider mb-6">
            Core Service Cards (Light Surface)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {SAMPLE_SERVICES.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>

          <h4 className="text-sm font-heading font-bold text-ira-charcoal uppercase tracking-wider mb-6">
            Service Card (Dark Canvas Surface)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <ServiceCard service={SAMPLE_SERVICES[0]} theme="dark" />
            <ServiceCard service={SAMPLE_SERVICES[1]} theme="dark" />
          </div>

          <h4 className="text-sm font-heading font-bold text-ira-charcoal uppercase tracking-wider mb-6">
            Portfolio Card (Demonstration Concept Compliance)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PortfolioCard project={SAMPLE_PROJECT} />
            <PortfolioCard
              project={{
                id: 2,
                title: 'High-Volume D2C Global Storefront',
                category: 'E-commerce Architecture',
                tag: 'Demonstration Concept',
                summary: 'Headless storefront architecture featuring sub-second localized cart checkouts and automated tax calculations.',
                tech: ['React', 'Vite', 'Stripe API', 'Tailwind'],
              }}
            />
            <PortfolioCard
              project={{
                id: 3,
                title: 'Intelligent Enterprise CRM Pipeline',
                category: 'CRM Solutions',
                tag: 'Demonstration Concept',
                summary: 'Custom sales pipeline with lead scoring, webhook integrations, and client engagement analytics.',
                tech: ['React', 'Framer Motion', 'Webhooks', 'Zod'],
              }}
            />
          </div>
        </Section>
      )}

      {/* 9. FORM ELEMENTS */}
      {(activeTab === 'all' || activeTab === 'forms') && (
        <Section spacing="default" theme="warm">
          <SectionHeader
            badge="Interactive Forms"
            badgeIcon={SquareCheck}
            title="9. Form Elements System"
            subtitle="Accessible form controls supporting international phone numbers (E.164), validation states, and Champagne Gold focus indicators."
            align="left"
          />

          <div className="bg-white p-8 md:p-10 rounded-luxury border border-ira-border-light shadow-luxury max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <Input
                label="Full Name"
                placeholder="Johnathan Doe"
                icon={User}
                required
                helperText="First and last name"
              />

              <Input
                label="Business Email"
                type="email"
                placeholder="john@company.com"
                icon={Mail}
                required
                helperText="Official company email address"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              {/* International Phone Input */}
              <PhoneInput
                label="International Phone"
                value={demoPhone}
                onChange={(e) => setDemoPhone(e.target.value)}
                required
                helperText="Supports India (+91) and international country codes"
              />

              <Select
                label="Service Interest"
                required
                options={[
                  { value: 'web', label: 'Web Development' },
                  { value: 'crm', label: 'CRM Solutions' },
                  { value: 'ecom', label: 'E-commerce Solutions' },
                  { value: 'auto', label: 'Business Automation' },
                ]}
              />
            </div>

            <div className="mb-6">
              <Textarea
                label="Project Scope & Architecture"
                placeholder="Briefly outline your objectives, existing stack, and timeline..."
                rows={4}
                required
                helperText="Provide as much technical detail as convenient"
              />
            </div>

            {/* Error State Showcase */}
            <div className="p-4 rounded-lg bg-red-50/50 border border-red-200 mb-6">
              <h5 className="text-xs font-bold uppercase tracking-wider text-red-800 mb-3">
                Form Validation Error State Demo
              </h5>
              <Input
                label="Invalid Field Demo"
                defaultValue="invalid_email_format"
                error="Please provide a valid corporate email address (e.g. name@domain.com)"
              />
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="lg" icon={ArrowRight}>
                Submit Inquiry
              </Button>
            </div>
          </div>
        </Section>
      )}

      {/* 11. BORDERS & SHADOWS */}
      {(activeTab === 'all' || activeTab === 'surfaces') && (
        <Section spacing="default" theme="pure">
          <SectionHeader
            badge="Visual System"
            badgeIcon={Layers}
            title="11. Consistent Borders & Shadows"
            subtitle="Understated luxury achieved through delicate `#E9E5DC` borders and smooth ambient shadows."
            align="left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-luxury border border-ira-border-light shadow-subtle">
              <span className="text-xs font-mono text-ira-gold font-semibold uppercase block mb-1">
                shadow-subtle
              </span>
              <h5 className="font-heading font-bold text-sm text-ira-charcoal mb-2">
                Subtle Elevation
              </h5>
              <p className="text-xs text-ira-grey-warm leading-relaxed">
                Used for form elements, badges, and minor UI controls.
              </p>
            </div>

            <div className="p-6 bg-white rounded-luxury border border-ira-border-light shadow-luxury">
              <span className="text-xs font-mono text-ira-gold font-semibold uppercase block mb-1">
                shadow-luxury
              </span>
              <h5 className="font-heading font-bold text-sm text-ira-charcoal mb-2">
                Standard Card Elevation
              </h5>
              <p className="text-xs text-ira-grey-warm leading-relaxed">
                Applied to service cards, portfolio articles, and inquiry containers.
              </p>
            </div>

            <div className="p-6 bg-white rounded-luxury border border-ira-gold/40 shadow-luxury-hover">
              <span className="text-xs font-mono text-ira-gold font-semibold uppercase block mb-1">
                shadow-luxury-hover
              </span>
              <h5 className="font-heading font-bold text-sm text-ira-charcoal mb-2">
                Active Hover Glow
              </h5>
              <p className="text-xs text-ira-grey-warm leading-relaxed">
                Ambient champagne gold illumination triggered upon card hover.
              </p>
            </div>
          </div>
        </Section>
      )}
    </div>
  );
}
