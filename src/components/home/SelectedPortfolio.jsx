import React from 'react';
import { Layers, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeader from '../common/SectionHeader';
import PortfolioCard from '../common/PortfolioCard';
import Button from '../common/Button';

const DEMO_PROJECTS = [
  {
    id: 1,
    title: 'Omnichannel B2B Portal & Catalog Engine',
    category: 'Web Development & Automation',
    tag: 'Demonstration Concept',
    summary: 'High-concurrency enterprise portal featuring live ERP inventory synchronization, multi-tier pricing, and automated contract workflows.',
    tech: ['React 18', 'Vite', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Enterprise Pipeline CRM & Analytics',
    category: 'CRM Solutions',
    tag: 'Demonstration Concept',
    summary: 'Custom lead scoring and automated sales pipeline engine with integrated webhook notification triggers and executive dashboards.',
    tech: ['React', 'Framer Motion', 'PostgreSQL', 'Webhooks'],
  },
  {
    id: 3,
    title: 'Global Direct-to-Consumer Flagship Store',
    category: 'E-commerce Solutions',
    tag: 'Demonstration Concept',
    summary: 'Cross-border digital flagship with localized pricing, dynamic tax calculation, E.164 phone validation, and headless checkout.',
    tech: ['React', 'Vite', 'Stripe Integration', 'Tailwind'],
  },
];

export default function SelectedPortfolio() {
  return (
    <section className="py-20 sm:py-28 bg-ira-white-warm relative overflow-hidden">
      <Container size="wide">
        <SectionHeader
          badge="Featured Architecture"
          badgeIcon={Layers}
          title="Selected Demonstration Work"
          subtitle="Explore our engineering capabilities and interface craftsmanship. In strict accordance with brand guidelines, prototype workflows are unambiguously labeled as demonstration concepts."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {DEMO_PROJECTS.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>

        <div className="flex justify-center">
          <Button to="/portfolio" variant="outline" size="md" icon={ArrowRight}>
            View All Architectural Concepts
          </Button>
        </div>
      </Container>
    </section>
  );
}

