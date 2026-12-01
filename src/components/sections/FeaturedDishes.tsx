import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function FeaturedDishes() {
  // Visual food representations as placeholders until actual food photography is provided
  const dishes = [
    {
      title: 'South Indian Breakfast Delights',
      category: 'Morning Traditions',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
      description: 'Golden fermented dosas, crispy medu vadas, and fluffy steamed idlis with fresh coconut chutneys.',
    },
    {
      title: 'Rich North Indian Curries',
      category: 'Simmered Gravies',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
      description: 'Slow-simmered cottage cheese, rich creamy dals, and aromatic seasonal vegetable specialties.',
    },
    {
      title: 'Fragrant Rice & Biryanis',
      category: 'Aromatic Feasts',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      description: 'Slow-cooked aged basmati rice infused with regional whole spices, herbs, and served hot.',
    },
    {
      title: 'Fresh Filter Coffee & Beverages',
      category: 'Artisanal Brews',
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
      description: 'Freshly pulled South Indian filter coffee with frothy decoctions, plus chilled coolers and shakes.',
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#080808] border-b border-[#C99A43]/20 relative">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/30 bg-[#17130E]">
            <Sparkles className="h-3 w-3 text-[#E7C477]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C477]">
              FEATURED FOOD
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#F8F4EC]">
            A Taste Worth Remembering.
          </h2>

          <p className="text-sm md:text-base text-[#B9AA91] leading-relaxed">
            Prepared with passion, pristine cleanliness, and reverence for traditional recipes. Discover an array of pure vegetarian culinary craftsmanship.
          </p>
        </div>

        {/* 4-Dish Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish) => (
            <div
              key={dish.title}
              className="group relative rounded-xl border border-[#C99A43]/20 bg-[#17130E] overflow-hidden transition-all duration-500 hover:border-[#C99A43]/60 hover:shadow-[0_0_24px_rgba(201,154,67,0.18)] flex flex-col justify-between"
            >
              <div>
                {/* Image Placeholder */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/50">
                  <Image
                    src={dish.image}
                    alt={dish.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17130E] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded bg-[#080808]/85 text-[#E7C477] border border-[#C99A43]/30 backdrop-blur-sm">
                    {dish.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-lg text-[#F8F4EC] group-hover:text-[#E7C477] transition-colors">
                    {dish.title}
                  </h3>
                  <p className="text-xs text-[#B9AA91] leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-5 pb-5 pt-2">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C99A43] group-hover:text-[#E7C477] transition-colors"
                >
                  <span>Explore in Menu</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Note Regarding Verified Menu Confirmation */}
        <p className="text-center text-[11px] text-[#877B68] mt-10">
          * Note: Actual restaurant dishes and pricing will be published upon formal menu confirmation by the management.
        </p>
      </Container>
    </section>
  );
}
