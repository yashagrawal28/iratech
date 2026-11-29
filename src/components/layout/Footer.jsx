import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  Clock,
  Globe,
  ShieldCheck,
  Linkedin,
  Github,
  Twitter,
  ArrowUpRight,
} from 'lucide-react';
import Container from '../common/Container';
import { COMPANY_INFO } from '../../data/companyInfo';
import { NAV_LINKS, FOOTER_LINKS } from '../../data/navigation';

const SOCIAL_ICONS = {
  Linkedin: Linkedin,
  Github: Github,
  Twitter: Twitter,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-ira-charcoal text-white pt-16 pb-12 border-t border-ira-border-dark mt-auto relative"
      aria-label="Site Footer"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-ira-border-dark/80">
          {/* Column 1: Brand Info & Description (Col Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Brand Logo with fixed dimensions */}
              <Link
                to="/"
                className="flex items-center gap-3.5 group inline-flex focus:outline-none mb-5"
                aria-label="IRA TECH Home"
              >
                <div className="w-10 h-10 rounded-lg bg-ira-charcoal-soft border border-ira-gold/30 flex items-center justify-center p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105 flex-shrink-0">
                  <img
                    src="/logo/concept-1/svg/monogram-gold.svg"
                    alt=""
                    width="28"
                    height="28"
                    className="w-7 h-7 object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-xl tracking-wider text-white flex items-center gap-1.5 leading-none">
                    IRA <span className="text-ira-gold font-semibold">TECH</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.22em] font-semibold text-ira-gold-soft mt-1">
                    {COMPANY_INFO.positioning}
                  </span>
                </div>
              </Link>

              <p className="text-sm text-ira-grey-light leading-relaxed mb-6 max-w-sm">
                {COMPANY_INFO.tagline} {COMPANY_INFO.mission}
              </p>

              {/* Social Media Links from Configurable Data */}
              <div className="flex items-center gap-3">
                {COMPANY_INFO.social.map((item) => {
                  const Icon = SOCIAL_ICONS[item.icon] || Globe;
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-ira-charcoal-soft border border-ira-border-dark flex items-center justify-center text-ira-grey-light hover:text-white hover:border-ira-gold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ira-gold"
                      aria-label={item.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Operational Tag */}
            <div className="mt-8 pt-6 border-t border-ira-border-dark/60 text-xs text-ira-grey-light flex items-center gap-2">
              <Globe className="w-4 h-4 text-ira-gold flex-shrink-0" />
              <span>{COMPANY_INFO.contact.coverage}</span>
            </div>
          </div>

          {/* Column 2: Four Primary Core Services (Col Span 3) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-4">
              Core Services
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-ira-grey-light">
              {FOOTER_LINKS.services.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-ira-gold transition-colors duration-200 inline-flex items-center gap-1.5 group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-ira-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-4">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-ira-grey-light">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-ira-gold transition-colors duration-200 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/design-system"
                  className="hover:text-ira-gold transition-colors duration-200 text-ira-gold-soft inline-block"
                >
                  Design System
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details & Compliance (Col Span 3) */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-4">
              Contact & Inquiries
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-ira-grey-light">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-ira-gold flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="hover:text-white transition-colors text-gray-200 underline"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-ira-gold flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span>India: {COMPANY_INFO.contact.phoneIndia}</span>
                  <span>Intl: {COMPANY_INFO.contact.phoneIntl}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-ira-gold flex-shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.contact.operatingHours}</span>
              </div>
            </div>

            {/* Compliance Badge */}
            <div className="mt-6 p-3 rounded-lg bg-ira-charcoal-soft border border-ira-border-dark text-[11px] text-ira-grey-light flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-ira-gold flex-shrink-0 mt-0.5" />
              <span>
                Demonstration work is explicitly labeled. Never inventing metrics or certifications.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ira-grey-light gap-4">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-ira-gold transition-colors">
              Privacy Policy
            </Link>
            <span className="text-ira-border-dark" aria-hidden="true">&bull;</span>
            <Link to="/terms" className="hover:text-ira-gold transition-colors">
              Terms of Service
            </Link>
            <span className="text-ira-border-dark" aria-hidden="true">&bull;</span>
            <span className="text-gray-400 italic">
              {COMPANY_INFO.promise}
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
