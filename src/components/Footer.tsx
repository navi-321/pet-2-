import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-stone/30 py-10 px-6 md:px-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + links */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <AppLogo
            text="Verdant"
            iconName="LeafIcon"
            size={28}
            className="text-forest"
          />
          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium text-charcoal/60">
            <a href="#testimonials" className="hover:text-forest transition-colors">
              Stories
            </a>
            <a href="#meet" className="hover:text-forest transition-colors">
              Our Studio
            </a>
            <a href="#cta" className="hover:text-forest transition-colors">
              Schedule Consultation
            </a>
            <a href="tel:+15555550247" className="hover:text-forest transition-colors">
              Contact
            </a>
          </nav>
        </div>

        {/* Right: social + legal */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-charcoal/40">
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full border border-stone/40 flex items-center justify-center hover:border-forest hover:text-forest transition-all"
            >
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full border border-stone/40 flex items-center justify-center hover:border-forest hover:text-forest transition-all"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
          <span className="hidden md:block text-stone/40">·</span>
          <span>© 2026 Verdant Studio</span>
          <span className="hidden md:block text-stone/40">·</span>
          <a href="#" className="hover:text-forest transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;