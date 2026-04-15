'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StatBandProps {
  stat: string;
  label: string;
}

const StatBand: React.FC<StatBandProps> = ({ stat, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="w-full bg-forest py-8 px-6 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 overflow-hidden relative"
    >
      {/* Subtle texture lines */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px w-full bg-cream"
            style={{ top: `${(i + 1) * 12.5}%` }}
          />
        ))}
      </div>
      <span
        className={`font-display text-4xl md:text-5xl font-bold text-sage transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {stat}
      </span>
      <span
        className={`text-cream/70 text-base md:text-lg font-medium uppercase tracking-widest transition-all duration-700 delay-200 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {label}
      </span>
    </div>
  );
};

export default StatBand;