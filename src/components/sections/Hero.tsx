'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, UtensilsCrossed, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen w-full flex items-center overflow-hidden bg-[#0C0A08] pt-24 pb-12 lg:pt-20 lg:pb-8 border-b border-[#C99A43]/15">
      <Container className="relative z-10 w-full py-6 lg:py-10">
        <div id="hero-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">

          {/* LEFT COLUMN: Clean Editorial Typography & Actions (Columns 1 to 5 - Zero Overlap) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left z-10 max-w-[520px]">

            {/* Title: Dhruti's Cafe & Fine Dine */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="font-serif text-4xl sm:text-[48px] lg:text-[48px] xl:text-[56px] text-[#FAF6EE] leading-[1.08] tracking-tight font-semibold mb-4"
            >
              Dhruti&apos;s <br />
              <span className="whitespace-nowrap">
                Cafe{' '}
                <span className="font-serif italic font-normal text-[#C99A43]">&amp;</span>{' '}
                Fine Dine
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="font-serif italic text-lg sm:text-[20px] text-[#EAE2D3] tracking-wide mb-3.5"
            >
              Where Every Meal Becomes a Memory.
            </motion.p>

            {/* Sub-description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="text-xs sm:text-[13.5px] text-[#A89C89] max-w-[380px] font-sans leading-relaxed tracking-normal mb-7"
            >
              Discover delicious flavours and a warm dining experience in the heart of Lingsugur.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-md text-xs sm:text-[13px] font-semibold tracking-wide text-[#0C0A08] bg-[#DFB054] hover:bg-[#E7BC66] hover:shadow-[0_4px_16px_rgba(223,176,84,0.3)] active:scale-[0.98] transition-all duration-300 group"
              >
                <span>Explore Our Menu</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
              <Link
                href="/#location"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-md text-xs sm:text-[13px] font-medium tracking-wide text-[#FAF6EE] border border-[#C99A43]/50 bg-transparent hover:border-[#C99A43] hover:bg-[#C99A43]/10 active:scale-[0.98] transition-all duration-300"
              >
                <MapPin className="h-4 w-4 text-[#C99A43]" />
                <span>Find Our Cafe</span>
              </Link>
            </motion.div>

            {/* Horizontal Divider */}
            <div className="w-full max-w-[400px] h-px bg-[#C99A43]/20 my-7" />

            {/* Bottom Metadata Badges: Compact 3-Column Bar with Vertical Dividers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-[400px]"
            >
              {/* Badge 1: Location */}
              <div className="flex items-center gap-2.5 pr-3 border-r border-[#C99A43]/20">
                <MapPin className="h-4 w-4 text-[#C99A43] shrink-0" />
                <div className="flex flex-col text-[11px] leading-snug">
                  <span className="font-medium text-[#FAF6EE]">Lingsugur,</span>
                  <span className="text-[#A89C89] text-[10px]">Karnataka</span>
                </div>
              </div>

              {/* Badge 2: Dine-In & Takeaway */}
              <div className="flex items-center gap-2.5 pr-3 border-r border-[#C99A43]/20">
                <UtensilsCrossed className="h-4 w-4 text-[#C99A43] shrink-0" />
                <div className="flex flex-col text-[11px] leading-snug">
                  <span className="font-medium text-[#FAF6EE]">Dine-In &amp;</span>
                  <span className="text-[#A89C89] text-[10px]">Takeaway</span>
                </div>
              </div>

              {/* Badge 3: Open Daily */}
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#C99A43] shrink-0" />
                <div className="flex flex-col text-[11px] leading-snug">
                  <span className="font-medium text-[#FAF6EE]">Open Daily</span>
                  <span className="text-[#A89C89] text-[10px] whitespace-nowrap">7:00 AM – 10:00 PM</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: Clean Dosa Platter Image (Columns 6 to 12 - No Overlap, No Background CSS) */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="relative w-full max-w-[660px] xl:max-w-[740px] aspect-[1036/784]"
            >
              <Image
                src="/images/food/dosa/hero-platter-exact.webp"
                alt="Dhruti's Cafe and Fine Dine Signature South Indian Masala Dosa Platter with Brass Filter Coffee"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain object-right select-none pointer-events-none"
              />
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
}
