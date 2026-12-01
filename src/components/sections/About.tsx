import React from 'react';
import Image from 'next/image';
import { Sparkles, Utensils, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { restaurantConfig } from '@/data/restaurant';

export function About() {
  const highlights = [
    {
      icon: Utensils,
      title: 'Culinary Artistry',
      desc: 'Authentic regional recipes made with fresh, locally sourced spices and traditional methods.',
    },
    {
      icon: HeartHandshake,
      title: 'Warm Hospitality',
      desc: 'Generous Indian hospitality welcoming families, highway travelers, and food lovers.',
    },
    {
      icon: ShieldCheck,
      title: 'Uncompromised Quality',
      desc: 'Strict cleanliness standards, fresh ingredients, and attentive table service.',
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F5F0E8] text-[#261F17] relative overflow-hidden">
      {/* Subtle Warm Ivory Texture Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EAE1D2]/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C99A43]/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Brand Story & Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/40 bg-[#EAE1D2]/60">
              <Sparkles className="h-3 w-3 text-[#9B7428]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B7428]">
                BRAND INTRODUCTION
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#17130E] leading-[1.15]">
              More Than Just a Meal.
            </h2>

            <p className="font-editorial italic text-xl md:text-2xl text-[#9B7428] leading-relaxed">
              &ldquo;{restaurantConfig.tagline}&rdquo;
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#4A4036] leading-relaxed">
              <p>
                {restaurantConfig.description}
              </p>
              <p>
                Whether you join us for an early morning crispy ghee roast dosa, a nourishing family lunch, or an elegant dinner along your highway journey, every guest is embraced with warmth, authentic taste, and impeccable care.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#C99A43]/20">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <div key={h.title} className="space-y-2">
                    <div className="inline-flex p-2.5 rounded-lg bg-[#EAE1D2] text-[#9B7428]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif font-semibold text-base text-[#17130E]">{h.title}</h3>
                    <p className="text-xs text-[#6B5E50] leading-normal">{h.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Authentic Visual Presentation */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Luxury Frame */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#C99A43]/40 shadow-2xl bg-[#17130E]">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/images/restaurant/exterior/dhrutis-cafe-front-night-enhanced.webp"
                    alt="Dhruti's Cafe official illuminated exterior at Angadi Comfort, Lingsugur"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Subtle Dark Gradient at bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 inset-x-5 text-center text-[#F8F4EC]">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#E7C477] font-semibold block mb-1">
                      ESTABLISHED SANCTUARY
                    </span>
                    <p className="font-serif text-lg tracking-wide">
                      Angadi Comfort · Lingsugur
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
