'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CtaHubProps {
  onBookClick: () => void;
}

const CtaHub: React.FC<CtaHubProps> = ({ onBookClick }) => {
  return (
    <section id="cta" className="py-24 px-6 md:px-10 bg-stone-light">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14 space-y-3">
          <p className="text-forest font-semibold uppercase tracking-widest text-sm">
            How can we transform your space?
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal font-bold italic leading-tight">
            Every garden. Every vision.
          </h2>
          <p className="text-charcoal/60 text-base max-w-xl mx-auto">
            Three ways to begin your landscape journey — choose what suits your needs.
          </p>
        </div>

        {/* Three Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tile 1: Book Consultation */}
          <button
            onClick={onBookClick}
            className="cta-tile bg-forest text-cream rounded-3xl p-8 text-left flex flex-col gap-6 shadow-md group"
          >
            <div className="w-14 h-14 rounded-xl bg-cream/15 flex items-center justify-center">
              <Icon name="CalendarDaysIcon" size={28} className="text-cream" variant="outline" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold italic">Book a Consultation</h3>
              <p className="text-cream/80 text-sm leading-relaxed">
                Schedule an on-site visit. We'll walk your property, discuss your vision, and outline possibilities.
              </p>
            </div>
            <div className="flex items-center gap-2 text-cream font-semibold text-sm mt-auto">
              <span>Get Started</span>
              <Icon name="ArrowRightIcon" size={16} className="text-cream group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Tile 2: Call Our Team */}
          <a
            href="tel:+15555550247"
            className="cta-tile bg-charcoal text-cream rounded-3xl p-8 flex flex-col gap-6 shadow-md group"
          >
            <div className="w-14 h-14 rounded-xl bg-cream/10 flex items-center justify-center relative">
              <Icon name="PhoneIcon" size={28} className="text-sage" variant="outline" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-sage rounded-full status-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold italic">Speak With Our Team</h3>
              <p className="text-cream/70 text-sm leading-relaxed">
                Have questions before committing? Call us directly. We're available Monday through Saturday, 8 AM – 6 PM.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sage font-semibold text-sm mt-auto">
              <span>(555) 555-0247</span>
              <Icon name="ArrowRightIcon" size={16} className="text-sage group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* Tile 3: Meet the Studio */}
          <a
            href="#meet"
            className="cta-tile bg-cream text-charcoal rounded-3xl p-8 flex flex-col gap-6 shadow-sm border border-stone/40 group"
          >
            <div className="w-14 h-14 rounded-xl bg-stone flex items-center justify-center">
              <Icon name="UserGroupIcon" size={28} className="text-forest" variant="outline" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold italic text-charcoal">
                New Client? Meet Our Studio
              </h3>
              <p className="text-charcoal/60 text-sm leading-relaxed">
                Watch our design philosophy in action. Learn who we are, how we work, and what your garden could become.
              </p>
            </div>
            <div className="flex items-center gap-2 text-forest font-semibold text-sm mt-auto">
              <span>Watch the Video</span>
              <Icon name="ArrowRightIcon" size={16} className="text-forest group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaHub;