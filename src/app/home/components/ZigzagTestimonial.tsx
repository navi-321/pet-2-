'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface ZigzagTestimonialProps {
  quote: string;
  name: string;
  role: string;
  detail: string;
  imageUrl: string;
  imageAlt: string;
  reversed?: boolean;
  index: number;
}

const ZigzagTestimonial: React.FC<ZigzagTestimonialProps> = ({
  quote,
  name,
  role,
  detail,
  imageUrl,
  imageAlt,
  reversed = false,
  index,
}) => {
  const photoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [photoRef.current, textRef.current].filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const photoClass = reversed ? 'scroll-reveal-right' : 'scroll-reveal-left';
  const textClass = reversed ? 'scroll-reveal-left' : 'scroll-reveal-right';

  // Alternating slight rotations for polaroid feel
  const rotations = [-1.5, 1, -0.8, 1.5, -1.2, 0.7];
  const rot = rotations[index % rotations.length];

  return (
    <div
      className={`flex flex-col ${
        reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } items-center gap-12 lg:gap-20 py-20 px-6 md:px-10 lg:px-16 max-w-6xl mx-auto`}
    >
      {/* Photo Side */}
      <div ref={photoRef} className={`w-full lg:w-1/2 ${photoClass}`}>
        <div
          className="polaroid rounded-sm relative zz-photo"
          style={{ transform: `rotate(${rot}deg)` }}
        >
          <div className="overflow-hidden rounded-sm aspect-[4/3] w-full">
            <AppImage
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-full object-cover"
              width={600}
              height={450}
            />
          </div>
          {/* Polaroid caption */}
          <div className="pt-2 pb-1 text-center">
            <span className="text-charcoal/50 text-xs font-display italic">{name}</span>
          </div>
        </div>
      </div>

      {/* Text Side */}
      <div ref={textRef} className={`w-full lg:w-1/2 ${textClass} space-y-6`}>
        {/* Quote mark */}
        <svg
          width="48"
          height="36"
          viewBox="0 0 48 36"
          fill="none"
          className="text-sage opacity-40"
        >
          <path
            d="M0 36V22.5C0 10.5 6 3.5 18 0L21 5C14 7.5 10.5 12 10.5 18H18V36H0ZM27 36V22.5C27 10.5 33 3.5 45 0L48 5C41 7.5 37.5 12 37.5 18H45V36H27Z"
            fill="currentColor"
          />
        </svg>

        <blockquote className="font-display text-xl md:text-2xl italic text-charcoal leading-relaxed">
          "{quote}"
        </blockquote>

        <div className="space-y-1 pt-2">
          <p className="font-semibold text-forest text-base">{name}</p>
          <p className="text-charcoal/60 text-sm">{role}</p>
        </div>

        <div className="border-l-4 border-sage pl-4 text-charcoal/70 text-sm leading-relaxed italic">
          {detail}
        </div>
      </div>
    </div>
  );
};

export default ZigzagTestimonial;