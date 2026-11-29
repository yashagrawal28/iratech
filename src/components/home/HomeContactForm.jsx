import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle2, Mail, Phone, Clock, MessageSquare, AlertCircle } from 'lucide-react';
import Container from '../common/Container';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import Button from '../common/Button';
import Input from '../common/form/Input';
import PhoneInput from '../common/form/PhoneInput';
import Select from '../common/form/Select';
import Textarea from '../common/form/Textarea';
import { COMPANY_INFO } from '../../data/companyInfo';
import { isValidInternationalPhone } from '../../utils/formatters';
import { submitContactInquiry } from '../../utils/formService';

const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Please provide your full name (at least 2 characters)'),
  email: z.string().email('Please enter a valid corporate email address'),
  phone: z.string().refine((val) => isValidInternationalPhone(val), {
    message: 'Please enter a valid international phone number (e.g. +91 98765 43210 or +1 800 555 0199)',
  }),
  service: z.string().min(1, 'Please select a primary service vertical'),
  message: z.string().min(10, 'Please briefly describe your objectives (minimum 10 characters)'),
  _honey: z.string().optional(),
});

export default function HomeContactForm() {
  const [submissionResult, setSubmissionResult] = useState(null);
  const [formError, setFormError] = useState(null);
  const [formLoadTimestamp, setFormLoadTimestamp] = useState(Date.now());

  useEffect(() => {
    setFormLoadTimestamp(Date.now());
  }, []);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      _honey: '',
    },
  });

  const onSubmit = async (data) => {
    setFormError(null);
    const { _honey, ...formData } = data;

    const result = await submitContactInquiry(formData, _honey, formLoadTimestamp);
    if (result.success) {
      setSubmissionResult(result);
      reset();
    } else {
      setFormError(result.error || 'Failed to transmit inquiry. Please try again or chat via WhatsApp.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-ira-white-warm relative scroll-mt-20">
      <Container size="wide">
        <SectionHeader
          badge="Start the Dialogue"
          title="Consult Our Technology Architects"
          subtitle="Tell us about your technical roadmap, upcoming launch, or operational bottlenecks. We evaluate every inquiry with engineering rigor."
          align="center"
          divider
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
          {/* Direct Details & Trust Card (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <Card className="p-8">
              <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-4">
                Direct Inquiry Desk
              </h3>
              <p className="text-sm text-ira-grey-warm leading-relaxed mb-6">
                Connect directly with our senior technology team. Every submission receives a preliminary architectural review within 24 business hours.
              </p>

              <div className="space-y-5 text-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-ira-charcoal font-semibold text-sm">Direct Email</strong>
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className="text-ira-grey-warm hover:text-ira-gold transition-colors text-xs underline font-mono"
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
                    <strong className="block text-ira-charcoal font-semibold text-sm">Direct Telephone</strong>
                    <span className="text-ira-grey-warm block">India: {COMPANY_INFO.contact.phoneIndia}</span>
                    <span className="text-ira-grey-warm block">International: {COMPANY_INFO.contact.phoneIntl}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-ira-charcoal font-semibold text-sm">Working Hours</strong>
                    <span className="text-ira-grey-warm block">{COMPANY_INFO.contact.operatingHours}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick WhatsApp Action Banner */}
            <div className="rounded-luxury border border-emerald-200 bg-emerald-50/70 p-6 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-emerald-950">
                    Prefer Instant Messaging?
                  </h4>
                  <span className="text-[11px] text-emerald-800">Direct WhatsApp Architecture Desk</span>
                </div>
              </div>
              <p className="text-xs text-emerald-900/80 mb-4">
                Chat with an architect directly on WhatsApp for preliminary scoping.
              </p>
              <a
                href={COMPANY_INFO.contact.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                <span>Open WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Form Container (Col Span 7) */}
          <div className="lg:col-span-7">
            <Card className="p-8 sm:p-10 bg-white">
              {submissionResult ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-ira-charcoal">
                    Inquiry Transmitted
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
                    Transmit Another Project Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  {/* Spam Protection Honeypot field (hidden from view) */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      label="Your Full Name"
                      placeholder="e.g. Johnathan Vance"
                      required
                      error={errors.fullName?.message}
                      {...register('fullName')}
                    />

                    <Input
                      label="Corporate Email"
                      type="email"
                      placeholder="e.g. name@company.com"
                      required
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* International Phone with Controller */}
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
                        />
                      )}
                    />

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
                        { value: 'full-enterprise-stack', label: 'Comprehensive Enterprise Suite' },
                      ]}
                    />
                  </div>

                  <Textarea
                    label="Project Objectives & Scope"
                    placeholder="Briefly describe your business goals, current tech stack, and expected timeline..."
                    rows={4}
                    required
                    error={errors.message?.message}
                    helperText="Please include any specific integrations or architecture requirements"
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
                    {isSubmitting ? 'Transmitting Specification...' : 'Request Project Consultation'}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
