import React from 'react';
import SEO from '../components/common/SEO';
import HeroSection from '../components/home/HeroSection';
import TrustIndicators from '../components/home/TrustIndicators';
import CoreServicesSection from '../components/home/CoreServicesSection';
import WhyIraTech from '../components/home/WhyIraTech';
import DevelopmentProcess from '../components/home/DevelopmentProcess';
import SelectedPortfolio from '../components/home/SelectedPortfolio';
import IndustriesSection from '../components/home/IndustriesSection';
import ClientVerification from '../components/home/ClientVerification';
import ContactCTASection from '../components/home/ContactCTASection';
import HomeContactForm from '../components/home/HomeContactForm';

export default function Home() {
  return (
    <>
      <SEO
        title="Digital Solutions. Built for Growth."
        description="IRA TECH is a premium technology agency specializing in Web Development, CRM Solutions, E-commerce Platforms, and Business Automation for businesses in India and worldwide."
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Indicators */}
      <TrustIndicators />

      {/* 3. Core Services */}
      <CoreServicesSection />

      {/* 4. Why Ira Tech */}
      <WhyIraTech />

      {/* 5. Development Process */}
      <DevelopmentProcess />

      {/* 6. Selected Portfolio (Strictly Labeled Demonstration Work) */}
      <SelectedPortfolio />

      {/* 7. Industries We Serve */}
      <IndustriesSection />

      {/* 8. Testimonials & Client Verification Standard (Adhering to anti-fabrication governance) */}
      <ClientVerification />

      {/* 9. Contact CTA Banner */}
      <ContactCTASection />

      {/* 10. Interactive Contact Form */}
      <HomeContactForm />
    </>
  );
}
