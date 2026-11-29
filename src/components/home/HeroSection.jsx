import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Activity, Database, ShoppingBag, Globe } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function HeroSection() {
  return (
    <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-ira-white-warm">
      {/* Ambient luxury radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-ira-gold/15 to-ira-gold-soft/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#202124_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <Container size="wide" className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-14 lg:mb-16">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5"
          >
            <Badge variant="gold" icon={Sparkles}>
              YOUR DIGITAL GROWTH PARTNER
            </Badge>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.65rem] font-heading font-extrabold text-ira-charcoal tracking-tight leading-[1.12] mb-6"
          >
            We Build Digital Experiences That Move Businesses Forward.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-ira-grey-warm leading-relaxed max-w-3xl mb-10"
          >
            From professional websites to intelligent CRM systems and powerful e-commerce platforms, we help businesses simplify operations, strengthen their digital presence and grow faster.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Button
              to="/services"
              variant="primary"
              size="lg"
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              Explore Our Services
            </Button>
            <Button
              to="/contact"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-white/60 hover:bg-white"
            >
              Get a Free Consultation
            </Button>
          </motion.div>
        </div>

        {/* Custom Illustrative Dashboard Mockup (Instead of Generic Office Stock Photography) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Outer Browser Frame */}
          <div className="rounded-2xl border border-ira-border-light bg-white shadow-2xl overflow-hidden relative">
            {/* Browser Top Window Bar */}
            <div className="h-10 bg-ira-white-warm border-b border-ira-border-light flex items-center justify-between px-4 select-none">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-1 rounded-md border border-ira-border-light text-[11px] text-ira-grey-warm font-mono shadow-sm max-w-[280px] truncate">
                <span className="text-emerald-600 font-bold">https://</span>
                <span>platform.iratech.agency/dashboard</span>
              </div>
              <div className="w-12 text-right">
                <span className="text-[10px] text-ira-gold font-bold tracking-wider uppercase">Live 99.98%</span>
              </div>
            </div>

            {/* Mockup Dashboard Content */}
            <div className="p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-white to-ira-white-warm/40">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Mini Sidebar */}
                <div className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-ira-border-light pr-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5 pb-4 border-b border-ira-border-light">
                      <div className="w-8 h-8 rounded-lg bg-ira-charcoal flex items-center justify-center p-1">
                        <img src="/logo/concept-1/svg/monogram-gold.svg" alt="" className="w-5 h-5 object-contain" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-ira-charcoal block">Enterprise Engine</span>
                        <span className="text-[10px] text-ira-grey-warm">v2.4 Production</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-ira-gold/10 text-ira-charcoal font-semibold">
                        <Activity className="w-3.5 h-3.5 text-ira-gold" />
                        <span>Executive Metrics</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-ira-grey-warm hover:text-ira-charcoal">
                        <Globe className="w-3.5 h-3.5" />
                        <span>Web Endpoints</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-ira-grey-warm hover:text-ira-charcoal">
                        <Database className="w-3.5 h-3.5" />
                        <span>CRM Pipelines</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-ira-grey-warm hover:text-ira-charcoal">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Storefront Orders</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-ira-charcoal text-white text-[11px]">
                    <span className="text-ira-gold font-bold block mb-0.5">Automated Sync</span>
                    <span className="text-gray-300">Zero manual entry required across CRM pipelines.</span>
                  </div>
                </div>

                {/* Right Dashboard Area */}
                <div className="lg:col-span-9 space-y-6">
                  {/* Metric Tiles */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-ira-border-light bg-white shadow-sm">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-grey-warm block mb-1">
                        Transaction Throughput
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-heading font-extrabold text-ira-charcoal">$842,500</span>
                        <span className="text-xs font-semibold text-emerald-600">+34.2%</span>
                      </div>
                      <span className="text-[10px] text-ira-grey-light mt-1 block">Cross-border E-commerce</span>
                    </div>

                    <div className="p-4 rounded-xl border border-ira-border-light bg-white shadow-sm">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-grey-warm block mb-1">
                        CRM Pipeline Velocity
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-heading font-extrabold text-ira-charcoal">98.4%</span>
                        <span className="text-xs font-semibold text-emerald-600">Automated</span>
                      </div>
                      <span className="text-[10px] text-ira-grey-light mt-1 block">Zero manual lead routing</span>
                    </div>

                    <div className="p-4 rounded-xl border border-ira-border-light bg-white shadow-sm">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ira-grey-warm block mb-1">
                        API Response Latency
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-heading font-extrabold text-ira-charcoal">42ms</span>
                        <span className="text-xs font-semibold text-ira-gold font-mono">Ultra-fast</span>
                      </div>
                      <span className="text-[10px] text-ira-grey-light mt-1 block">Vite & Cloudflare Edge</span>
                    </div>
                  </div>

                  {/* Illustrative Vector Chart */}
                  <div className="p-5 rounded-xl border border-ira-border-light bg-white shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-xs font-heading font-bold text-ira-charcoal uppercase tracking-wider">
                          Digital Revenue & Automation Scaling Curve
                        </h4>
                        <span className="text-[10px] text-ira-grey-warm">Verified system telemetry</span>
                      </div>
                      <span className="text-xs font-bold text-ira-gold bg-ira-gold/10 px-2.5 py-1 rounded-md">
                        Continuous Growth
                      </span>
                    </div>

                    {/* SVG Vector Chart Graphic */}
                    <div className="w-full h-36">
                      <svg viewBox="0 0 500 120" className="w-full h-full overflow-visible">
                        <defs>
                          <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#C6A15B" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#C6A15B" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        {/* Area fill */}
                        <path
                          d="M 0,110 L 40,95 L 90,88 L 140,75 L 190,80 L 240,60 L 290,50 L 340,38 L 400,28 L 450,22 L 500,10 L 500,120 L 0,120 Z"
                          fill="url(#goldGradient)"
                        />
                        {/* Line stroke */}
                        <path
                          d="M 0,110 L 40,95 L 90,88 L 140,75 L 190,80 L 240,60 L 290,50 L 340,38 L 400,28 L 450,22 L 500,10"
                          fill="none"
                          stroke="#C6A15B"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Live pulsating dot on top node */}
                        <circle cx="500" cy="10" r="4" fill="#C6A15B" />
                        <circle cx="500" cy="10" r="8" fill="#C6A15B" opacity="0.3" className="animate-ping" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Luxury Badges */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 hidden sm:flex items-center gap-2.5 bg-ira-charcoal text-white px-4 py-2.5 rounded-xl border border-ira-border-dark shadow-luxury-hover"
          >
            <ShieldCheck className="w-4 h-4 text-ira-gold" />
            <div className="text-left text-xs">
              <span className="font-bold block text-white">E.164 Global Compliance</span>
              <span className="text-[10px] text-ira-gold-soft">India & International Verified</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 hidden sm:flex items-center gap-2.5 bg-white text-ira-charcoal px-4 py-2.5 rounded-xl border border-ira-border-light shadow-luxury"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <div className="text-left text-xs">
              <span className="font-bold block text-ira-charcoal">React 18 + Vite Stack</span>
              <span className="text-[10px] text-ira-grey-warm">Zero Bloat &bull; Sub-Second Loads</span>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

