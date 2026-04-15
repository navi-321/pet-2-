'use client';

import React, { useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const MeetTheFamily: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [leftRef.current, rightRef.current].filter(Boolean);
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

  return (
    <section
      id="meet"
      ref={sectionRef}
      className="py-24 px-6 md:px-10 lg:px-16 max-w-6xl mx-auto">
      
      <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
        {/* Left: Video placeholder */}
        <div ref={leftRef} className="w-full lg:w-1/2 scroll-reveal-left">
          <div className="relative rounded-3xl overflow-hidden aspect-video bg-forest shadow-xl group cursor-pointer">
            <AppImage
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae"
              alt="Landscape architect reviewing garden plans in a lush green outdoor setting"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-500 group-hover:scale-105 transition-transform"
              width={900}
              height={506} />
            
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-cream/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="#2D5A3D"
                  className="ml-1">
                  
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
            </div>
            {/* Duration badge */}
            <div className="absolute bottom-4 right-4 bg-forest/80 text-cream text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              3:22
            </div>
          </div>
        </div>

        {/* Right: Story */}
        <div ref={rightRef} className="w-full lg:w-1/2 scroll-reveal-right space-y-6">
          <p className="text-forest font-semibold uppercase tracking-widest text-sm">
            Meet Our Studio
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal font-bold italic leading-tight">
            Fifteen years of cultivated beauty.
          </h2>
          <p className="text-charcoal/70 text-base leading-relaxed">
            Verdant Studio began in 2009 when our founder left a prestigious landscape architecture firm to pursue a more personal approach to garden design. What started as a one-person operation sketching planting plans at a kitchen table has grown into a studio of designers, horticulturists, and craftsmen united by a single belief: every outdoor space holds the potential for something extraordinary.
          </p>
          <p className="text-charcoal/70 text-base leading-relaxed">
            We don't impose designs onto land — we listen to what the soil, the light, and the surrounding architecture are already whispering. Whether we're transforming a compact urban courtyard or reimagining a five-acre estate, our process remains the same: patient observation, thoughtful collaboration, and meticulous attention to how plants grow, bloom, and mature through the seasons.
          </p>

          {/* Credentials row */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
            { icon: 'AcademicCapIcon', label: 'Licensed Landscape Architects' },
            { icon: 'ClockIcon', label: '15+ Years in Practice' },
            { icon: 'MapPinIcon', label: 'Pacific Northwest Region' },
            { icon: 'StarIcon', label: '4.9 / 5 across 280 reviews' }].
            map((item) =>
            <div key={item.label} className="flex items-center gap-3 text-sm text-charcoal/70">
                <div className="w-8 h-8 rounded-xl bg-stone flex items-center justify-center shrink-0">
                  <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={16} className="text-forest" />
                </div>
                <span>{item.label}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default MeetTheFamily;