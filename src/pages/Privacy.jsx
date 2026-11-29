import React from 'react';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import { COMPANY_INFO } from '../data/companyInfo';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="py-12 md:py-20">
      <SEO
        title="Privacy Policy"
        description="IRA TECH's privacy policy, data protection standards, and client confidentiality protocols."
      />

      <Section theme="warm" spacing="none" containerSize="narrow">
        <SectionHeader
          badge="Legal & Compliance"
          badgeIcon={ShieldCheck}
          title="Privacy & Data Protection Policy"
          subtitle={`Effective Date: 2026. ${COMPANY_INFO.name} is dedicated to maintaining the highest standards of data integrity and client confidentiality.`}
          align="left"
          divider
        />

        <div className="space-y-8">
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-2">
                  1. Information We Collect
                </h3>
                <p className="text-sm text-ira-grey-warm leading-relaxed">
                  We collect information strictly necessary to provide engineering services, respond to project inquiries, and support technical implementations. This includes corporate contact information, business requirements, and communication logs submitted through our contact channels.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-2">
                  2. Purpose & Utilization of Data
                </h3>
                <p className="text-sm text-ira-grey-warm leading-relaxed">
                  Collected data is used solely for technical consultation, architectural roadmapping, and contractual delivery. We strictly do not sell, rent, or monetize client or prospect information to third-party brokers or advertisers.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-2">
                  3. Contact & Compliance Inquiries
                </h3>
                <p className="text-sm text-ira-grey-warm leading-relaxed">
                  For questions concerning data privacy or to request the deletion of your consultation records, please email our security desk directly at{' '}
                  <a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-ira-gold font-semibold underline">
                    {COMPANY_INFO.contact.email}
                  </a>.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}

