import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { menuCategories } from '@/data/menu';

export function MenuCategories() {
  return (
    <section className="py-24 md:py-32 bg-[#F5F0E8] text-[#261F17] relative border-b border-[#C99A43]/20">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/40 bg-[#EAE1D2]/60">
            <Sparkles className="h-3 w-3 text-[#9B7428]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B7428]">
              CURATED SELECTION
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#17130E]">
            Explore Our Menu.
          </h2>

          <p className="text-sm md:text-base text-[#6B5E50] leading-relaxed">
            Exactly eight dedicated culinary chapters covering South Indian morning staples, wholesome afternoon meals, and evening highway feasts.
          </p>
        </div>

        {/* Required 8-Category Grid:
            Desktop: 4 columns × 2 rows (lg:grid-cols-4)
            Mobile: 2 columns × 4 rows (grid-cols-2) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {menuCategories.map((cat, index) => (
            <Link
              key={cat.slug}
              href="/menu"
              className="group relative rounded-xl border border-[#C99A43]/30 bg-[#FFFFFF] overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:border-[#C99A43] hover:-translate-y-1 flex flex-col"
            >
              {/* Category Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE1D2]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Category Number Badge */}
                <span className="absolute top-2.5 left-2.5 text-[9px] font-mono font-bold tracking-widest text-[#F8F4EC] bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10">
                  0{index + 1}
                </span>

                {/* Arrow Icon */}
                <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-[#C99A43] text-[#080808] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-3 w-3" />
                </div>
              </div>

              {/* Title & Description */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#17130E] group-hover:text-[#9B7428] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] font-medium text-[#9B7428] mt-0.5">
                    {cat.subtitle}
                  </p>
                  <p className="text-[11px] text-[#6B5E50] mt-2 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-[#EAE1D2] flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase text-[#9B7428]">
                  <span>View Details</span>
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Action Link */}
        <div className="mt-14 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] bg-[#17130E] text-[#F8F4EC] hover:bg-[#C99A43] hover:text-[#080808] transition-colors shadow-lg"
          >
            Open Complete Digital Menu
          </Link>
        </div>
      </Container>
    </section>
  );
}
