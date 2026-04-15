'use client';

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MascotHero from './components/MascotHero';
import ZigzagTestimonial from './components/ZigzagTestimonial';
import StatBand from './components/StatBand';
import CtaHub from './components/CtaHub';
import MeetTheFamily from './components/MeetTheFamily';
import BookingModal from './components/BookingModal';

/* ─── Testimonial Data ─── */
const TESTIMONIALS = [
{
  quote:
  "We had lived in our home for eight years before calling Verdant. In six weeks, they transformed our neglected backyard into a space where we actually want to spend time. Our kids play in the meadow lawn while my husband and I drink coffee on the stone patio. It's become the heart of our home.",
  name: 'Elena Vasquez',
  role: 'Homeowner, Portland OR — quarter-acre garden redesign',
  detail:
  "Elena's property had been untouched since the previous owners. Verdant installed native plantings, a rain garden, and a curved bluestone patio in spring 2023.",
  imageUrl:
  "https://images.unsplash.com/photo-1558904541-efa843a96f01",
  imageAlt:
  'Family gathered on a modern stone patio surrounded by lush green plantings and flowering perennials',
  reversed: false
},
{
  quote:
  "As a property developer, I've worked with dozens of landscape firms. Verdant is the only one I recommend to buyers now. They don't just install plants — they understand how outdoor spaces flow, how light moves through the day, how a garden should feel in its fifth year, not just its first.",
  name: 'Marcus Chen',
  role: 'Real estate developer, Seattle WA — 12 properties landscaped',
  detail:
  "Marcus discovered Verdant after seeing their work at a client's home. He has commissioned gardens for twelve luxury properties across the Pacific Northwest.",
  imageUrl:
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae",
  imageAlt:
  'Modern garden with geometric stone pathways, ornamental grasses, and mature trees at golden hour',
  reversed: true
},
{
  quote:
  "I was skeptical about hiring a designer for our small urban lot. Verdant proved that size doesn't limit beauty. They created distinct 'rooms' in our garden — a shaded reading nook, a sunny herb garden, a compact dining area under a trained espalier apple. Every square foot serves a purpose.",
  name: 'Sarah Whitmore',
  role: 'Urban homeowner, Vancouver BC — compact city garden',
  detail:
  "Sarah's 1,200 sq ft lot was redesigned in 2022. Verdant maximized vertical space with trellises and selected dwarf cultivars for year-round interest.",
  imageUrl:
  "https://images.unsplash.com/photo-1598902108854-10e335adac99",
  imageAlt:
  'Intimate urban garden with wooden dining area, climbing vines on trellises, and potted herbs',
  reversed: false
}];


const STAT_BANDS = [
{ stat: '340+', label: 'gardens designed' },
{ stat: '94%', label: 'client referral rate' },
{ stat: '18 yrs', label: 'average design lifespan' }];


/* ─── Floating Hero Stat Cards ─── */
const HeroStatCards: React.FC = () =>
<>
    {/* Card A: top-left */}
    <div className="float-a absolute top-8 left-0 md:-left-8 bg-stone-light rounded-2xl shadow-md border border-stone/20 px-5 py-4 flex items-center gap-3 max-w-[180px]">
      <div className="w-10 h-10 rounded-xl bg-sage/15 flex items-center justify-center shrink-0">
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
          <path
          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
          stroke="#2D5A3D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p className="text-forest font-bold text-lg leading-none">60 mi</p>
        <p className="text-charcoal/50 text-xs mt-0.5">service radius</p>
      </div>
    </div>

    {/* Card B: top-right */}
    <div className="float-b absolute top-4 right-0 md:-right-6 bg-forest text-cream rounded-2xl shadow-md px-5 py-4 flex items-center gap-3 max-w-[190px]">
      <div className="w-10 h-10 rounded-xl bg-sage/25 flex items-center justify-center shrink-0">
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#8FA68E" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      </div>
      <div>
        <p className="text-cream font-bold text-lg leading-none">4.9 ★</p>
        <p className="text-cream/60 text-xs mt-0.5">280 reviews</p>
      </div>
    </div>

    {/* Card C: bottom-right */}
    <div className="float-c absolute bottom-12 right-0 md:-right-4 bg-stone-light rounded-2xl shadow-md border border-stone/20 px-5 py-4 flex items-center gap-3 max-w-[200px]">
      <div className="w-10 h-10 rounded-xl bg-sage/15 flex items-center justify-center shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2D5A3D" strokeWidth="2" strokeLinecap="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>
      <div>
        <p className="text-forest font-bold text-lg leading-none">Est. 2009</p>
        <p className="text-charcoal/50 text-xs mt-0.5">design studio</p>
      </div>
    </div>
  </>;


/* ─── Main Page ─── */
export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Hero line reveal with staggered delays
    const lines = heroTitleRef.current?.querySelectorAll('.line-reveal');
    if (lines) {
      lines.forEach((line, i) => {
        setTimeout(() => line.classList.add('revealed'), 300 + i * 180);
      });
    }
    // Tagline fade
    if (taglineRef.current) {
      setTimeout(() => taglineRef.current?.classList.add('revealed'), 1200);
    }

    // Scroll reveal observer
    const scrollEls = document.querySelectorAll(
      '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right'
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    scrollEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header onBookClick={() => setModalOpen(true)} />
      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <main>
        {/* ─── HERO ─── */}
        <section className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-6 md:px-10 overflow-hidden bg-cream texture-overlay">
          {/* Soft background gradient */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 right-0 w-2/3 h-2/3 rounded-full blur-[120px] opacity-20"
              style={{ background: 'radial-gradient(circle, #8FA68E 0%, transparent 70%)' }} />
            
            <div
              className="absolute bottom-0 left-0 w-1/2 h-1/2 rounded-full blur-[100px] opacity-15"
              style={{ background: 'radial-gradient(circle, #6B7B4C 0%, transparent 70%)' }} />
            
          </div>

          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            {/* Left: Copy */}
            <div className="space-y-8 order-2 lg:order-1">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 bg-stone-light px-4 py-2 rounded-full border border-stone/30">
                <span className="w-2 h-2 rounded-full bg-forest inline-block" />
                <span className="text-charcoal/70 text-xs font-semibold uppercase tracking-widest">
                  Landscape Design · Pacific Northwest
                </span>
              </div>

              {/* Headline */}
              <div ref={heroTitleRef} className="space-y-1">
                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.1]">
                  <span className="line-reveal">
                    <span>Your outdoor</span>
                  </span>
                  <span className="line-reveal">
                    <span className="italic text-sage">space should feel</span>
                  </span>
                  <span className="line-reveal">
                    <span>like coming home.</span>
                  </span>
                </h1>
              </div>

              {/* Tagline */}
              <p
                ref={taglineRef}
                className="tagline-fade font-display text-xl italic text-forest font-medium">
                
                Thoughtful gardens. Lasting beauty.
              </p>

              <p className="text-charcoal/65 text-base leading-relaxed max-w-lg">
                We design gardens that grow more beautiful with each passing season. From intimate courtyards to sprawling estates, every project begins with listening — to your land, your lifestyle, and the quiet possibilities waiting in your soil.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-forest text-cream px-8 py-4 rounded-full font-semibold text-base hover:bg-forest-light transition-all hover:scale-105 shadow-md flex items-center justify-center gap-2">
                  
                  Start Your Consultation
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                <a
                  href="tel:+15555550247"
                  className="border-2 border-forest text-forest px-8 py-4 rounded-full font-semibold text-base hover:bg-forest hover:text-cream transition-all flex items-center justify-center gap-2">
                  
                  <span className="w-2 h-2 rounded-full bg-forest inline-block status-pulse" />
                  Speak With Our Team
                </a>
              </div>
            </div>

            {/* Right: Mascot + floating cards */}
            <div className="relative order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-sm md:max-w-md">
                <MascotHero />
                <HeroStatCards />
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
            <span className="text-charcoal text-xs uppercase tracking-widest font-medium">Scroll</span>
            <div className="w-px h-10 bg-charcoal/20 relative overflow-hidden">
              <div
                className="absolute top-0 w-full bg-forest"
                style={{
                  height: '40%',
                  animation: 'slideDown 1.5s ease-in-out infinite'
                }} />
              
            </div>
          </div>
          <style jsx>{`
            @keyframes slideDown {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(300%); }
            }
          `}</style>
        </section>

        {/* ─── TRUST BADGES ─── */}
        <div className="bg-stone border-y border-stone/30 py-6 px-6 overflow-hidden">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
            {[
            'Licensed & Insured',
            'Sustainable Practices',
            'Native Plant Specialists',
            '15+ Years Experience',
            'Award-Winning Designs'].
            map((badge) =>
            <span key={badge} className="text-charcoal text-xs font-bold uppercase tracking-[0.15em]">
                {badge}
              </span>
            )}
          </div>
        </div>

        {/* ─── ZIGZAG TESTIMONIALS ─── */}
        <section id="testimonials" className="bg-cream">
          {TESTIMONIALS.map((t, i) =>
          <React.Fragment key={t.name}>
              <ZigzagTestimonial
              quote={t.quote}
              name={t.name}
              role={t.role}
              detail={t.detail}
              imageUrl={t.imageUrl}
              imageAlt={t.imageAlt}
              reversed={t.reversed}
              index={i} />
            
              {/* Stat band between testimonials */}
              {i < TESTIMONIALS.length - 1 &&
            <StatBand
              stat={STAT_BANDS[i].stat}
              label={STAT_BANDS[i].label} />

            }
            </React.Fragment>
          )}
          {/* Final stat band after last testimonial */}
          <StatBand
            stat={STAT_BANDS[STAT_BANDS.length - 1].stat}
            label={STAT_BANDS[STAT_BANDS.length - 1].label} />
          
        </section>

        {/* ─── CTA HUB ─── */}
        <CtaHub onBookClick={() => setModalOpen(true)} />

        {/* ─── MEET THE FAMILY ─── */}
        <MeetTheFamily />

        {/* ─── FINAL CTA STRIP ─── */}
        <div className="bg-forest py-16 px-6 text-center space-y-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
              'repeating-linear-gradient(45deg, #FAFAF8 0px, #FAFAF8 1px, transparent 1px, transparent 20px)'
            }} />
          
          <p className="text-sage font-semibold uppercase tracking-widest text-sm relative z-10">
            Begin your transformation
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream font-bold italic leading-tight relative z-10">
            Your garden is waiting.
          </h2>
          <p className="text-cream/60 text-base max-w-md mx-auto relative z-10">
            Schedule a consultation. We'll bring the vision to life.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="relative z-10 bg-sage text-forest px-10 py-4 rounded-full font-semibold text-base hover:bg-sage-light transition-all hover:scale-105 shadow-xl">
            
            Start Your Consultation
          </button>
        </div>
      </main>

      <Footer />
    </>);

}