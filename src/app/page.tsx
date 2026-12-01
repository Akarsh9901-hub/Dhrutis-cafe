import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { FeaturedDishes } from '@/components/sections/FeaturedDishes';
import { MenuCategories } from '@/components/sections/MenuCategories';
import { Experience } from '@/components/sections/Experience';
import { Gallery } from '@/components/sections/Gallery';
import { Reviews } from '@/components/sections/Reviews';
import { Location } from '@/components/sections/Location';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Cinematic Hero Section (Dark Canvas) */}
      <Hero />

      {/* 2. Section A: Brand Introduction - "More Than Just a Meal" (Warm Ivory Palette) */}
      <About />

      {/* 3. Section B: Featured Food - "A Taste Worth Remembering" (Dark Canvas) */}
      <FeaturedDishes />

      {/* 4. Section C: Menu Categories - "Explore Our Menu" (Warm Ivory Palette - 4x2 Desktop / 2x4 Mobile) */}
      <MenuCategories />

      {/* 5. Section D: Dining Experience - "The Dhruti's Experience" (Dark Canvas) */}
      <Experience />

      {/* 6. Section E: Photo Gallery - Moments at Dhruti's (Dark Canvas) */}
      <Gallery />

      {/* 7. Section F: Customer Reviews - Verified 5.0 Google Reviews (Warm Ivory Palette) */}
      <Reviews />

      {/* 8. Section G: Location & Opening Hours - Highway Address, Plus Code & Schedule (Dark Canvas) */}
      <Location />

      {/* 9. Section H: Direct Contact & Enquiries (Dark Canvas) */}
      <Contact />
    </div>
  );
}
