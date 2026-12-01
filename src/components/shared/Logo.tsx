import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface LogoProps {
  className?: string;
  variant?: 'full' | 'compact' | 'symbol';
}

export function Logo({ className, variant = 'full' }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3.5 group text-left ${className || ''}`}
      aria-label="Dhruti's Cafe and Fine Dine - Home"
    >
      {/* Official Branding: Golden D monogram with integrated leaf and fork motif from user logo.png */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C99A43]/70 bg-gradient-to-b from-[#1C1711] via-[#120F0B] to-[#080808] text-[#E7C477] shadow-[0_0_18px_rgba(201,154,67,0.3)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#E7C477] overflow-hidden p-1.5">
        <Image
          src="/images/brand/logo-symbol-transparent.png"
          alt="Dhruti's Monogram"
          width={40}
          height={40}
          className="object-contain w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
          priority
        />
      </div>

      {variant !== 'symbol' && (
        <div className="flex flex-col">
          <span className="font-serif text-lg md:text-xl font-medium tracking-[0.08em] text-[#F8F4EC] transition-colors duration-300 group-hover:text-[#E7C477] leading-none">
            DHRUTI&apos;S
          </span>
          {variant === 'full' && (
            <span className="text-[9px] tracking-[0.24em] uppercase text-[#C99A43] font-sans mt-1 font-semibold leading-none">
              Cafe &amp; Fine Dine
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
