import React from 'react';
import Image from 'next/image';
import { Sun, Coffee, Moon, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function Experience() {
  const experiences = [
    {
      time: '07:00 AM – 11:30 AM',
      title: 'Morning Breakfast & Fresh Brews',
      subtitle: 'Crisp Dosas & Steaming Filter Coffee',
      desc: 'Start your journey with golden fermented crepes, fluffy idlis, and authentic South Indian filter coffee in a serene morning ambiance.',
      icon: Coffee,
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    },
    {
      time: '12:00 PM – 04:30 PM',
      title: 'Everyday Family Dining & Thalis',
      subtitle: 'Nourishing Lunches & Rice Platters',
      desc: 'Generous traditional thalis, fragrant basmati pulaos, and comfortable seating crafted for travelers and family gatherings.',
      icon: Sun,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80',
    },
    {
      time: '06:30 PM – 11:30 PM',
      title: 'Fine Evening Feasts & Breads',
      subtitle: 'Tandoori Delicacies & Rich Gravies',
      desc: 'Ambient lighting, freshly baked clay oven breads, and richly spiced North Indian curries for a celebratory evening retreat.',
      icon: Moon,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#17130E] border-b border-[#C99A43]/20 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#C99A43]/10 blur-[140px] rounded-full pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/30 bg-[#080808]">
            <Sparkles className="h-3 w-3 text-[#E7C477]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C477]">
              MOMENTS &amp; AMBIANCE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#F8F4EC]">
            The Dhruti&apos;s Experience.
          </h2>

          <p className="text-sm md:text-base text-[#B9AA91] leading-relaxed">
            From sunrise filter coffee to serene highway candlelit dining, discover how our ambiance adapts throughout the day.
          </p>
        </div>

        {/* 3 Editorial Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <div
                key={exp.title}
                className="group relative rounded-2xl border border-[#C99A43]/25 bg-[#080808] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-[#C99A43]/60 hover:shadow-[0_0_30px_rgba(201,154,67,0.18)]"
              >
                <div>
                  {/* Editorial Photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 border border-[#C99A43]/30 backdrop-blur-sm text-[#E7C477] text-[10px] font-medium tracking-wider">
                      <Icon className="h-3 w-3" />
                      <span>{exp.time}</span>
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="p-6 sm:p-7 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C99A43] block">
                      Phase 0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#F8F4EC] group-hover:text-[#E7C477] transition-colors leading-snug">
                      {exp.title}
                    </h3>
                    <p className="font-editorial italic text-sm text-[#C99A43]/90">
                      {exp.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-[#B9AA91] leading-relaxed pt-1">
                      {exp.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="h-[1px] w-full bg-[#C99A43]/15 mb-3" />
                  <span className="text-[11px] uppercase tracking-wider text-[#E7C477]/80 font-medium">
                    Pure Vegetarian Excellence
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
