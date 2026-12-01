'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/shared/Logo';
import { primaryNavLinks } from '@/data/navigation';
import { MobileMenu } from '@/components/layout/MobileMenu';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500 ${isScrolled
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#C99A43]/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-[#0C0A08]/90 backdrop-blur-sm py-4 md:py-5 border-b border-[#C99A43]/15'
          }`}
      >
        <Container className="flex items-center justify-between">
          {/* Logo on Left */}
          <Logo />

          {/* Centered Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {primaryNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 py-1 ${
                    isActive
                      ? 'text-[#E7C477] border-b border-[#C99A43]'
                      : 'text-[#FAF6EE]/80 hover:text-[#E7C477]'
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Outlined "VISIT US" Button */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-6 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF6EE] border border-[#C99A43]/60 bg-transparent hover:border-[#C99A43] hover:bg-[#C99A43]/10 rounded-md active:scale-[0.98] transition-all duration-300"
            >
              <span>VISIT US</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/#contact"
              className="text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1.5 border border-[#C99A43] text-[#E7C477] hover:bg-[#C99A43]/15 transition-colors"
            >
              Visit
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-[#F8F4EC] hover:text-[#E7C477] transition-colors focus:outline-none"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </Container>
      </header>

      {/* Elegant Mobile Navigation Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
