'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface HeaderProps {
  onBookClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-10 flex items-center justify-between ${
        scrolled ? 'nav-scrolled' : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <AppLogo
          text="Verdant"
          iconName="LeafIcon"
          size={36}
          className="text-forest"
        />
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-charcoal">
        <a href="#testimonials" className="hover-underline hover:text-forest transition-colors">
          Stories
        </a>
        <a href="#meet" className="hover-underline hover:text-forest transition-colors">
          Our Studio
        </a>
        <a
          href="tel:+15555550247"
          className="flex items-center gap-2 text-forest hover:text-forest-light transition-colors"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-forest status-pulse" />
          (555) 555-0247
        </a>
        <button
          onClick={onBookClick}
          className="bg-forest text-cream px-6 py-2.5 rounded-full font-semibold hover:bg-forest-light transition-all hover:scale-105 shadow-sm"
        >
          Schedule Consultation
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2 text-charcoal"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {menuOpen ? (
            <>
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </>
          ) : (
            <>
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </>
          )}
        </svg>
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-cream border-t border-stone/20 py-6 px-6 flex flex-col gap-4 md:hidden shadow-lg">
          <a
            href="#testimonials"
            onClick={() => setMenuOpen(false)}
            className="text-charcoal font-semibold py-2 border-b border-stone"
          >
            Stories
          </a>
          <a
            href="#meet"
            onClick={() => setMenuOpen(false)}
            className="text-charcoal font-semibold py-2 border-b border-stone"
          >
            Our Studio
          </a>
          <a
            href="tel:+15555550247"
            className="text-forest font-semibold py-2 border-b border-stone flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-forest" />
            Call Us
          </a>
          <button
            onClick={() => {
              setMenuOpen(false);
              onBookClick();
            }}
            className="bg-forest text-cream px-6 py-3 rounded-full font-semibold w-full"
          >
            Schedule Consultation
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;