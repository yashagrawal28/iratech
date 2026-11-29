import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import Container from '../common/Container';
import Button from '../common/Button';
import { cn } from '../../utils/cn';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();
  const drawerRef = useRef(null);

  const isScrolled = scrollY > 15;

  // Close mobile drawer upon route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close on Escape key press for accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Accessible Skip Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-ira-gold text-white font-semibold text-sm rounded-md shadow-luxury-hover outline-none"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300 h-[76px] flex items-center',
          isScrolled
            ? 'bg-ira-white-warm/95 backdrop-blur-md border-b border-ira-border-light shadow-subtle'
            : 'bg-ira-white-warm/80 backdrop-blur-sm border-b border-transparent'
        )}
      >
        <Container size="wide" className="h-full">
          <div className="flex items-center justify-between h-full">
            {/* Approved Brand Logo (Fixed Dimensions to Avoid Layout Shifts) */}
            <Link
              to="/"
              className="flex items-center gap-3.5 group focus:outline-none select-none"
              aria-label="IRA TECH Home"
            >
              <div className="w-10 h-10 rounded-lg bg-ira-charcoal flex items-center justify-center p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105 border border-ira-charcoal-soft flex-shrink-0">
                <img
                  src="/logo/concept-1/svg/monogram-gold.svg"
                  alt=""
                  width="28"
                  height="28"
                  className="w-7 h-7 object-contain"
                  loading="eager"
                />
              </div>

              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl tracking-wider text-ira-charcoal flex items-center gap-1.5 leading-none">
                  IRA <span className="text-ira-gold font-semibold">TECH</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.22em] font-semibold text-ira-grey-warm hidden sm:block mt-1">
                  Digital Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium transition-colors duration-200 relative py-1.5 outline-none focus-visible:text-ira-gold',
                      isActive
                        ? 'text-ira-charcoal font-semibold'
                        : 'text-ira-grey-warm hover:text-ira-charcoal'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.name}</span>
                      {isActive && (
                        <span
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-ira-gold rounded-full transition-all duration-300"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Let's Talk CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                to="/contact"
                variant="primary"
                size="md"
                icon={ArrowUpRight}
                aria-label="Let's Talk - Contact IRA TECH"
              >
                Let's Talk
              </Button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-ira-charcoal rounded-lg hover:bg-ira-gold/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ira-gold"
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-ira-charcoal transition-transform duration-200" />
                ) : (
                  <Menu className="w-6 h-6 text-ira-charcoal transition-transform duration-200" />
                )}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            className="lg:hidden absolute top-[76px] left-0 right-0 bg-white border-b border-ira-border-light shadow-luxury-hover px-6 py-6 animate-in fade-in slide-in-from-top-2 duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation Links">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-between',
                      isActive
                        ? 'bg-ira-gold/10 text-ira-charcoal font-semibold border-l-2 border-ira-gold'
                        : 'text-ira-grey-warm hover:bg-ira-white-warm hover:text-ira-charcoal'
                    )
                  }
                >
                  <span>{item.name}</span>
                  <span className="text-xs text-ira-gold font-mono">&rarr;</span>
                </NavLink>
              ))}

              <div className="pt-4 border-t border-ira-border-light mt-2">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon={ArrowUpRight}
                >
                  Let's Talk
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
