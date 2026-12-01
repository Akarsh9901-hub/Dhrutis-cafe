import React from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { galleryItems } from '@/data/gallery';

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#080808] border-b border-[#C99A43]/20 relative">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/30 bg-[#17130E]">
            <Sparkles className="h-3 w-3 text-[#E7C477]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C477]">
              PHOTO GALLERY
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#F8F4EC]">
            Moments at Dhruti&apos;s.
          </h2>

          <p className="text-sm md:text-base text-[#B9AA91] leading-relaxed">
            A visual glimpse into our establishment, highway dining architecture, warm interior hospitality, and kitchen artistry.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl border border-[#C99A43]/20 bg-[#17130E] overflow-hidden shadow-lg transition-all duration-500 hover:border-[#C99A43]/70 hover:shadow-[0_0_25px_rgba(201,154,67,0.2)] flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/60">
                <Image
                  src={item.imagePath}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17130E] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 left-3 text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-black/75 text-[#E7C477] border border-[#C99A43]/30 backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-serif text-base text-[#F8F4EC] group-hover:text-[#E7C477] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#B9AA91] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
