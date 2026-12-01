import React from 'react';
import Link from 'next/link';
import { Navigation, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/shared/Logo';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { restaurantConfig } from '@/data/restaurant';
import { footerNavLinks } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="w-full border-t border-[#C99A43]/20 bg-[#120F0B] text-[#F8F4EC] pt-16 pb-12">
      <Container className="space-y-12">
        {/* Top Tier: Logo, Quick Links, Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <Logo />
            <p className="font-editorial italic text-sm text-[#C99A43] leading-relaxed">
              &ldquo;{restaurantConfig.tagline}&rdquo;
            </p>
            <p className="text-xs text-[#B9AA91] leading-relaxed">
              Authentic regional tastes, peaceful atmosphere, and refined dining hospitality in Lingsugur, Karnataka.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#E7C477]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {footerNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B9AA91] hover:text-[#E7C477] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Highway Location */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#E7C477]">
              Location
            </h4>
            <p className="text-xs text-[#B9AA91] leading-relaxed">
              {restaurantConfig.address.fullAddress}
            </p>
            <p className="text-xs font-mono text-[#E7C477]">
              Plus Code: {restaurantConfig.address.plusCode}
            </p>
            <a
              href={restaurantConfig.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C99A43] hover:text-[#E7C477] transition-colors pt-1"
            >
              <Navigation className="h-3 w-3" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Operating Hours Summary */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#E7C477]">
              Hours
            </h4>
            <div className="text-xs text-[#B9AA91] space-y-1">
              <div className="flex items-center gap-1.5 text-[#F8F4EC]">
                <Clock className="h-3.5 w-3.5 text-[#C99A43]" />
                <span className="font-semibold">Open Daily</span>
              </div>
              <p>Thu – Tue: 7:00 AM – 11:30 PM</p>
              <p>Wednesday: 7:00 AM – 10:30 PM</p>
            </div>
            <SocialLinks />
          </div>
        </div>

        {/* Bottom Tier: Copyright & Regulatory Notice */}
        <div className="pt-8 border-t border-[#C99A43]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#877B68]">
          <p>
            &copy; {new Date().getFullYear()} {restaurantConfig.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Laxmi Temple, Angadi Comfort, Raichur - Bagalkote Rd, Lingsugur
          </p>
        </div>
      </Container>
    </footer>
  );
}
