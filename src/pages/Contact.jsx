import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import SEO from '../components/common/SEO';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Input from '../components/common/form/Input';
import PhoneInput from '../components/common/form/PhoneInput';
import Select from '../components/common/form/Select';
import Textarea from '../components/common/form/Textarea';
import { COMPANY_INFO } from '../data/companyInfo';
import { isValidInternationalPhone } from '../utils/formatters';
import { submitContactInquiry } from '../utils/formService';
import {
  Mail,
  Phone,
  Clock,
  Globe,
  Send,
  CheckCircle2,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  Lock,
  AlertCircle,
} from 'lucide-react';

const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Please provide your full name (minimum 2 characters)'),
  email: z.string().email('Please enter a valid corporate email address'),
  phone: z.string().refine((val) => isValidInternationalPhone(val), {
    message: 'Please enter a valid international phone number (e.g. +91 98765 43210 or +1 800 555 0199)',
  }),
  service: z.string().min(1, 'Please select a primary capability interest'),
  message: z.string().min(10, 'Please briefly describe your objectives (minimum 10 characters)'),
  _honey: z.string().optional(),
});

export default function Contact() {
  const [submissionResult, setSubmissionResult] = useState(null);
  const [formError, setFormError] = useState(null);
  const [formLoadTimestamp, setFormLoadTimestamp] = useState(Date.now());
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const defaultService = queryParams.get('service') || '';

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: defaultService,
      message: '',
      _honey: '',
    },
  });

  useEffect(() => {
    setFormLoadTimestamp(Date.now());
    if (defaultService) {
      setValue('service', defaultService);
    }
  }, [defaultService, setValue]);

  const onSubmit = async (data) => {
    setFormError(null);
    const { _honey, ...formData } = data;

    const result = await submitContactInquiry(formData, _honey, formLoadTimestamp);
    if (result.success) {
      setSubmissionResult(result);
      reset();
    } else {
      setFormError(result.error || 'Failed to transmit inquiry. Please try again or reach out directly on WhatsApp.');
    }
  };

  return (
    <div className="pb-20">
      <SEO
        title="Contact Us — Architecture Consultation & Inquiries"
        description="Connect with IRA TECH. Serving enterprises in India and internationally for Web Development, CRM Solutions, E-commerce, and Business Automation."
      />

      {/* Hero Header */}
      <section className="pt-16 pb-20 sm:pt-20 sm:pb-28 bg-ira-white-warm border-b border-ira-border-light relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-ira-gold/10 blur-[130px] rounded-full pointer-events-none" />

        <Container size="default" className="relative z-10 text-center">
          <Badge variant="gold" icon={Sparkles} className="mb-5">
            Direct Architecture Desk
          </Badge>

          <h1 className="heading-display-1 text-ira-charcoal max-w-4xl mx-auto mb-6">
            Start the Dialogue with Our Technology Architects.
          </h1>

          <p className="text-body-lead max-w-3xl mx-auto mb-8">
            Whether you are expanding from India or scaling cross-border operations worldwide, our senior engineering team is prepared to review your requirements with technical rigor.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-ira-grey-warm font-medium">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>24-Hour Technical Evaluation</span>
            </span>
            <span className="text-ira-border-light" aria-hidden="true">&bull;</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Mutual Non-Disclosure Protection</span>
            </span>
            <span className="text-ira-border-light" aria-hidden="true">&bull;</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Dual-Market India & Global Support</span>
            </span>
          </div>
        </Container>
      </section>

      {/* Contact Layout */}
      <Section spacing="default" theme="pure">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 max-w-6xl mx-auto">
          {/* Column 1: Contact Details & WhatsApp CTA (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Direct Contact Card */}
            <Card className="p-8">
              <h2 className="text-xl font-heading font-bold text-ira-charcoal mb-4">
                Corporate Inquiries
              </h2>
              <p className="text-xs text-ira-grey-warm leading-relaxed mb-6">
                Direct channels for enterprise clients, strategic technical partnerships, and preliminary architecture consultations.
              </p>

              <div className="space-y-5 text-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-ira-charcoal font-semibold text-sm">Official Email</strong>
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className="text-ira-charcoal hover:text-ira-gold transition-colors font-mono underline"
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-ira-charcoal font-semibold text-sm">Telephone Desks</strong>
                    <span className="text-ira-grey-warm block">India: {COMPANY_INFO.contact.phoneIndia}</span>
                    <span className="text-ira-grey-warm block">International: {COMPANY_INFO.contact.phoneIntl}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-ira-charcoal font-semibold text-sm">Desk Hours</strong>
                    <span className="text-ira-grey-warm block">{COMPANY_INFO.contact.operatingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-ira-charcoal font-semibold text-sm">Operations Coverage</strong>
                    <span className="text-ira-grey-warm block">{COMPANY_INFO.contact.coverage}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Dedicated WhatsApp CTA Card */}
            <div className="rounded-luxury border border-emerald-200 bg-gradient-to-br from-emerald-50/70 to-emerald-100/40 p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-emerald-950">
                    Direct WhatsApp Architecture Desk
                  </h3>
                  <span className="text-[11px] text-emerald-800 font-medium">
                    Rapid Scoping & Messaging
                  </span>
                </div>
              </div>

              <p className="text-xs text-emerald-900/80 leading-relaxed mb-5">
                Prefer immediate messaging? Reach out directly to our architecture coordination desk on WhatsApp for preliminary project scope discussions.
              </p>

              <a
                href={COMPANY_INFO.contact.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wider uppercase shadow-sm transition-all duration-200"
              >
                <span>Chat on WhatsApp ({COMPANY_INFO.contact.whatsapp.number})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* NDA & Confidentiality Notice */}
            <div className="p-6 rounded-luxury bg-white border border-ira-border-light shadow-sm flex items-start gap-3.5">
              <Lock className="w-5 h-5 text-ira-gold flex-shrink-0 mt-0.5" />
              <div className="text-xs text-ira-grey-warm leading-relaxed">
                <strong className="text-ira-charcoal block mb-0.5">Mutual Non-Disclosure Guaranteed:</strong>
                All business discussions, feature concepts, and architectural details submitted to IRA TECH remain strictly confidential.
              </div>
            </div>
          </div>

          {/* Column 2: Interactive Enquiry Form (Col Span 7) */}
          <div className="lg:col-span-7">
            <Card className="p-8 sm:p-10 bg-white shadow-luxury">
              {submissionResult ? (
                <div className="text-center py-14 space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-ira-charcoal">
                    Project Brief Received
                  </h3>
                  <div className="inline-block bg-ira-white-warm border border-ira-border-light px-4 py-1.5 rounded-full text-xs font-mono font-semibold text-ira-charcoal">
                    Reference ID: <span className="text-ira-gold">{submissionResult.referenceId}</span>
                  </div>
                  <p className="text-sm text-ira-grey-warm max-w-md mx-auto leading-relaxed">
                    {submissionResult.message}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSubmissionResult(null);
                      setFormLoadTimestamp(Date.now());
                    }}
                    className="mt-4"
                  >
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  {/* Spam Protection Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <input
                      type="text"
                      tabIndex="-1"
                      autoComplete="off"
                      {...register('_honey')}
                    />
                  </div>

                  {formError && (
                    <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="border-b border-ira-border-light pb-4 mb-2">
                    <h2 className="text-lg font-heading font-bold text-ira-charcoal">
                      Project Specification Form
                    </h2>
                    <p className="text-xs text-ira-grey-warm">
                      Fields marked with <span className="text-ira-gold">*</span> are required for architectural evaluation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      label="Your Full Name"
                      placeholder="e.g. Johnathan Vance"
                      required
                      error={errors.fullName?.message}
                      {...register('fullName')}
                    />

                    <Input
                      label="Corporate Email Address"
                      type="email"
                      placeholder="e.g. name@company.com"
                      required
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* International Phone with Country Dial Code Selector */}
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field }) => (
                        <PhoneInput
                          label="International Phone"
                          required
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          error={errors.phone?.message}
                          helperText="Country code followed by your number"
                        />
                      )}
                    />

                    {/* Service Selection */}
                    <Select
                      label="Primary Capability Interest"
                      required
                      error={errors.service?.message}
                      {...register('service')}
                      options={[
                        { value: 'web-development', label: 'Web Development' },
                        { value: 'crm-solutions', label: 'CRM Solutions' },
                        { value: 'ecommerce-solutions', label: 'E-commerce Solutions' },
                        { value: 'business-automation', label: 'Business Automation' },
                        { value: 'full-enterprise-suite', label: 'Comprehensive Enterprise Suite' },
                      ]}
                    />
                  </div>

                  <Textarea
                    label="Project Objectives & Scope"
                    placeholder="Briefly describe your objectives, existing tech stack, required third-party integrations, and target deployment timeline..."
                    rows={5}
                    required
                    error={errors.message?.message}
                    helperText="Please include any specific compliance or architectural constraints"
                    {...register('message')}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    loading={isSubmitting}
                    icon={Send}
                    fullWidth
                  >
                    {isSubmitting ? 'Transmitting Specification...' : 'Transmit Project Specification'}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
}
