import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Globe, Database, ShoppingBag, Cpu } from 'lucide-react';
import { cn } from '../../utils/cn';

const ICON_MAP = {
  Globe: Globe,
  Database: Database,
  ShoppingBag: ShoppingBag,
  Cpu: Cpu,
};

/**
 * Official Service Card for IRA TECH core services.
 */
export default function ServiceCard({
  service,
  className = '',
  theme = 'light', // 'light' or 'dark'
}) {
  const Icon = ICON_MAP[service.icon] || Globe;
  const isDark = theme === 'dark';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group flex flex-col justify-between rounded-luxury border p-7 sm:p-8 transition-all duration-300 relative overflow-hidden',
        isDark
          ? 'bg-ira-charcoal border-ira-border-dark text-white hover:border-ira-gold/50 hover:shadow-luxury-hover'
          : 'bg-white border-ira-border-light text-ira-charcoal hover:border-ira-gold/50 shadow-luxury hover:shadow-luxury-hover',
        className
      )}
    >
      {/* Decorative top gold micro-accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ira-gold/0 to-transparent group-hover:via-ira-gold/70 transition-all duration-500" />

      <div>
        {/* Icon & Index Badge */}
        <div className="flex items-center justify-between mb-6">
          <div
            className={cn(
              'w-13 h-13 p-3.5 rounded-xl border flex items-center justify-center transition-all duration-300',
              isDark
                ? 'bg-ira-charcoal-soft border-ira-border-dark text-ira-gold group-hover:bg-ira-gold group-hover:text-white'
                : 'bg-ira-gold/10 border-ira-gold/25 text-ira-gold group-hover:bg-ira-gold group-hover:text-white group-hover:border-ira-gold'
            )}
          >
            <Icon className="w-6 h-6 stroke-[1.8]" />
          </div>

          {service.category && (
            <span className="text-[11px] font-semibold tracking-widest uppercase text-ira-grey-light">
              {service.category}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className={cn(
            'text-xl sm:text-2xl font-heading font-bold mb-3 transition-colors duration-200 group-hover:text-ira-gold',
            isDark ? 'text-white' : 'text-ira-charcoal'
          )}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className={cn(
            'text-sm leading-relaxed mb-6',
            isDark ? 'text-ira-grey-light' : 'text-ira-grey-warm'
          )}
        >
          {service.description}
        </p>

        {/* Feature Highlights */}
        {service.features && service.features.length > 0 && (
          <ul className="space-y-2.5 mb-8 pt-4 border-t border-ira-border-light/60">
            {service.features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2.5 text-xs text-ira-grey-warm">
                <span className="w-4 h-4 rounded-full bg-ira-gold/10 text-ira-gold flex items-center justify-center flex-shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                </span>
                <span className={isDark ? 'text-gray-300' : 'text-ira-charcoal'}>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-ira-border-light/70 flex items-center justify-between mt-auto">
        <span className="text-xs font-semibold tracking-wider text-ira-gold uppercase flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-1">
          Explore Capability <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </motion.div>
  );
}
