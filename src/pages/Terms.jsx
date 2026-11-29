import React from 'react';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import { COMPANY_INFO } from '../data/companyInfo';
import { FileCheck, Scale, Award } from 'lucide-react';

export default function Terms() {
  return (
    <div className="py-12 md:py-20">
      <SEO
        title="Terms of Service"
        description="IRA TECH terms of service, engagement protocols, and intellectual property provisions."
      />

      <Section theme="warm" spacing="none" containerSize="narrow">
        <SectionHeader
          badge="Legal & Governance"
          badgeIcon={FileCheck}
          title="Terms of Service & Engagement"
          subtitle={`Standard engagement conditions governing commercial software development and consulting services provided by ${COMPANY_INFO.name}.`}
          align="left"
          divider
        />

        <div className="space-y-8">
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-2">
                  1. Scope of Engagement
                </h3>
                <p className="text-sm text-ira-grey-warm leading-relaxed">
                  All bespoke technology development, CRM implementation, and automation workflows are governed by explicit Statements of Work (SOW) executed between IRA TECH and the client organization.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-2">
                  2. Intellectual Property & Code Ownership
                </h3>
                <p className="text-sm text-ira-grey-warm leading-relaxed">
                  Upon fulfillment of contractual milestones, all proprietary source code, application architectures, and client-specific digital assets transfer fully to the client, subject to the explicit terms set forth in the master service agreement.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}

