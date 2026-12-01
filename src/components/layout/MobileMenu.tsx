'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, MapPin, Clock, ArrowRight } from 'lucide-react';
import { primaryNavLinks } from '@/data/navigation';
import { Logo } from '@/components/shared/Logo';
import { restaurantConfig } from '@/data/restaurant';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#080808] border-l border-[#C99A43]/20 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#C99A43]/15">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#B9AA91] hover:text-[#E7C477] transition-colors rounded-full hover:bg-white/5"
              aria-label="Close navigation menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 flex flex-col space-y-4">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="group flex items-center justify-between text-base font-serif tracking-wider text-[#F8F4EC] hover:text-[#E7C477] py-2 transition-colors border-b border-white/5"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-[#C99A43]/40 group-hover:text-[#E7C477] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer actions inside mobile menu */}
        <div className="pt-6 border-t border-[#C99A43]/15 space-y-4">
          <div className="text-xs text-[#B9AA91] space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#C99A43]" />
              <span>{restaurantConfig.address.fullAddress}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#C99A43]" />
              <span>Open Daily for Lunch &amp; Dinner</span>
            </div>
          </div>

          <Link
            href="/#contact"
            onClick={onClose}
            className="block w-full text-center py-3 bg-gradient-to-r from-[#E7C477] via-[#C99A43] to-[#9B7428] text-[#080808] font-semibold text-xs tracking-widest uppercase hover:brightness-110 transition-all shadow-[0_0_20px_rgba(201,154,67,0.3)]"
          >
            Visit Us
          </Link>
        </div>
      </div>
    </div>
  );
}
