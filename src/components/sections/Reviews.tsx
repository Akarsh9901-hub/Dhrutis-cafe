import React from 'react';
import { Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { testimonials } from '@/data/testimonials';
import { restaurantConfig } from '@/data/restaurant';

export function Reviews() {
  const { reviewsSummary } = restaurantConfig;

  return (
    <section id="reviews" className="py-24 md:py-32 bg-[#F5F0E8] text-[#261F17] border-b border-[#C99A43]/20 relative">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/40 bg-[#EAE1D2]/60">
            <Sparkles className="h-3 w-3 text-[#9B7428]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B7428]">
              CUSTOMER REVIEWS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#17130E]">
            Verified Guest Reflections.
          </h2>

          <p className="text-sm md:text-base text-[#6B5E50] leading-relaxed">
            Authentic feedback from real patrons who visited Dhruti&apos;s Cafe and Fine Dine in Lingsugur.
          </p>

          {/* Rating Badge Display - Strictly Showing Exact Source & 3 Reviews */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3 rounded-xl bg-white border border-[#C99A43]/30 shadow-sm mt-4">
            <div className="flex items-center gap-1.5 text-[#C99A43]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#C99A43] text-[#C99A43]" />
              ))}
            </div>
            <span className="font-serif font-bold text-lg text-[#17130E]">
              {reviewsSummary.rating.toFixed(1)} / 5.0
            </span>
            <span className="text-xs text-[#6B5E50] font-sans">
              · Based on {reviewsSummary.totalReviews} verified reviews on {reviewsSummary.source}
            </span>
          </div>
        </div>

        {/* Testimonials Cards (Exact Visible Feedback Only) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-[#C99A43]/30 bg-white p-7 sm:p-8 shadow-md flex flex-col justify-between relative hover:shadow-xl transition-shadow"
            >
              <div className="space-y-4">
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#C99A43]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#C99A43] text-[#C99A43]" />
                  ))}
                </div>

                {/* Exact Quote */}
                <blockquote className="font-serif italic text-lg sm:text-xl text-[#17130E] leading-relaxed whitespace-pre-line">
                  &ldquo;{t.comment}&rdquo;
                </blockquote>
              </div>

              {/* Author & Verification Footnote */}
              <div className="pt-6 mt-6 border-t border-[#EAE1D2] flex items-center justify-between">
                <div>
                  <span className="font-semibold text-sm text-[#17130E] block">
                    {t.authorName}
                  </span>
                  <span className="text-[11px] text-[#9B7428] block">
                    {t.role} · {t.source}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Public Review</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-[#6B5E50] mt-10">
          * Notice: Testimonials reflect verbatim public reviews submitted to Google. We do not fabricate or artificially inflate ratings.
        </p>
      </Container>
    </section>
  );
}
