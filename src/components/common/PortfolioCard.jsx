import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import Badge from './Badge';
import { cn } from '../../utils/cn';

/**
 * Official Portfolio Card for IRA TECH.
 * Staged for project showcase and strictly labels conceptual work as Demonstration Concepts.
 */
export default function PortfolioCard({
  project,
  className = '',
}) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group flex flex-col justify-between bg-white border border-ira-border-light rounded-luxury overflow-hidden shadow-luxury hover:shadow-luxury-hover hover:border-ira-gold/40 transition-all duration-300',
        className
      )}
    >
      {/* Mockup Preview Area / Architectural Wireframe Accent */}
      <div className="relative h-48 bg-gradient-to-br from-ira-white-warm via-ira-border-light/30 to-ira-gold/10 p-6 flex flex-col justify-between border-b border-ira-border-light overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative z-10 flex items-center justify-between">
          <Badge variant="gold" size="sm" icon={Sparkles}>
            {project.tag || 'Demonstration Concept'}
          </Badge>
          <span className="text-[11px] font-semibold text-ira-grey-warm uppercase tracking-wider bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-md border border-ira-border-light">
            {project.category}
          </span>
        </div>

        {/* Conceptual Monogram Watermark */}
        <div className="relative z-10 flex items-center justify-center py-2">
          <div className="w-12 h-12 rounded-xl bg-white/90 border border-ira-gold/30 flex items-center justify-center p-2 shadow-sm transition-transform duration-300 group-hover:scale-110">
            <img src="/logo/concept-1/svg/monogram-gold.svg" alt="Architecture Mark" className="w-full h-full object-contain" />
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-ira-grey-warm">
          <span className="flex items-center gap-1 font-mono">
            <Layers className="w-3.5 h-3.5 text-ira-gold" />
            <span>ARCH-V{project.id || '1'}.0</span>
          </span>
          <span className="font-medium text-ira-charcoal">Enterprise Stack</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-heading font-bold text-ira-charcoal mb-2.5 group-hover:text-ira-gold transition-colors duration-200">
            {project.title}
          </h3>

          <p className="text-sm text-ira-grey-warm leading-relaxed mb-6">
            {project.summary}
          </p>
        </div>

        <div>
          {/* Tech stack badges */}
          <div className="pt-4 border-t border-ira-border-light flex flex-wrap gap-1.5 mb-5">
            {project.tech && project.tech.map((t) => (
              <span
                key={t}
                className="text-[11px] font-medium bg-ira-white-warm px-2.5 py-1 rounded-md border border-ira-border-light text-ira-charcoal"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-ira-gold uppercase">
            <span>Inspect Architecture</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

