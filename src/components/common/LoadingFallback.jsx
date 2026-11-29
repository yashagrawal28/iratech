import React from 'react';

export default function LoadingFallback() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center py-20">
      <div className="relative w-12 h-12 flex items-center justify-center mb-4">
        {/* Subtle spinning gold ring */}
        <div className="absolute inset-0 rounded-full border-2 border-ira-gold/20 border-t-ira-gold animate-spin" />
        <img
          src="/logo/concept-1/svg/monogram-gold.svg"
          alt="IRA TECH"
          width="20"
          height="20"
          className="w-5 h-5 object-contain"
        />
      </div>
      <span className="text-xs font-heading font-semibold uppercase tracking-widest text-ira-grey-warm">
        Loading Platform...
      </span>
    </div>
  );
}

