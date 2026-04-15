'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const BookingModal: React.FC<BookingModalProps> = ({ open, onClose }) => {
  const [zip, setZip] = useState('');
  const [propertySize, setPropertySize] = useState('');
  const [day, setDay] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only: no backend integration
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setZip('');
    setPropertySize('');
    setDay('');
    onClose();
  };

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-backdrop"
      onClick={(e) => e.target === overlayRef.current && handleClose()}
    >
      <div className="modal-panel bg-cream rounded-3xl shadow-2xl w-full max-w-md p-8 md:p-10 relative">
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone flex items-center justify-center hover:bg-stone-dark transition-colors"
          aria-label="Close consultation form"
        >
          <Icon name="XMarkIcon" size={18} className="text-charcoal" />
        </button>

        {!submitted ? (
          <>
            <div className="mb-8 space-y-2">
              <p className="text-forest font-semibold uppercase tracking-widest text-xs">
                Request a Visit
              </p>
              <h2 className="font-display text-3xl text-charcoal font-bold italic">
                Schedule Your Consultation
              </h2>
              <p className="text-charcoal/60 text-sm">
                We'll respond within one business day to arrange your on-site consultation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Zip Code */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-widest text-charcoal/60">
                  Your Location (Zip Code)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 97201"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  required
                  maxLength={5}
                  className="w-full bg-stone-light border-b-2 border-stone/50 py-3 text-charcoal text-lg font-medium focus:outline-none focus:border-forest placeholder:text-charcoal/25 transition-colors"
                />
              </div>

              {/* Property Size */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-widest text-charcoal/60">
                  Approximate Property Size
                </label>
                <input
                  type="text"
                  placeholder="e.g. half-acre lot, quarter acre, etc."
                  value={propertySize}
                  onChange={(e) => setPropertySize(e.target.value)}
                  required
                  className="w-full bg-stone-light border-b-2 border-stone/50 py-3 text-charcoal text-lg font-medium focus:outline-none focus:border-forest placeholder:text-charcoal/25 transition-colors"
                />
              </div>

              {/* Preferred Day */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-widest text-charcoal/60">
                  Preferred Day of Week
                </label>
                <div className="flex flex-wrap gap-2">
                  {DAYS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDay(d)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                        day === d
                          ? 'bg-forest text-cream border-forest' :'bg-stone-light border-stone/50 text-charcoal hover:border-forest hover:text-forest'
                      }`}
                    >
                      {d.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-forest text-cream py-4 rounded-full font-semibold text-base hover:bg-forest-light transition-all hover:scale-[1.02] shadow-md mt-2"
              >
                Request Consultation
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-5">
            <div className="w-20 h-20 rounded-full bg-sage/15 flex items-center justify-center mx-auto">
              <Icon name="CheckCircleIcon" size={40} className="text-forest" variant="solid" />
            </div>
            <h3 className="font-display text-3xl text-charcoal font-bold italic">
              We'll be in touch!
            </h3>
            <p className="text-charcoal/60 text-sm leading-relaxed max-w-xs mx-auto">
              Expect a response within one business day. We look forward to exploring your garden vision.
            </p>
            <button
              onClick={handleClose}
              className="text-forest font-semibold text-sm hover:text-forest-light transition-colors underline underline-offset-2"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;