import React from 'react';
import { MapPin, Clock, Navigation, Check, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { restaurantConfig } from '@/data/restaurant';

export function Location() {
  const { address, hours, services, directionsUrl } = restaurantConfig;

  return (
    <section id="location" className="py-24 md:py-32 bg-[#17130E] border-b border-[#C99A43]/20 relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/30 bg-[#080808]">
            <MapPin className="h-3 w-3 text-[#E7C477]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C477]">
              LOCATION &amp; TIMINGS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#F8F4EC]">
            Find Us in Lingsugur.
          </h2>

          <p className="text-sm md:text-base text-[#B9AA91] leading-relaxed">
            Conveniently located along the Raichur - Bagalkote highway for families, tourists, and daily commuters.
          </p>
        </div>

        {/* 2-Column Responsive Layout: Left (Address & Services), Right (Opening Hours) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address, Plus Code & Available Services */}
          <div className="lg:col-span-7 space-y-6">
            {/* Address Card */}
            <div className="rounded-2xl border border-[#C99A43]/30 bg-[#080808] p-7 sm:p-8 space-y-5 shadow-xl">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#C99A43]/15 text-[#E7C477] shrink-0 mt-0.5">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl text-[#F8F4EC]">
                    Complete Address
                  </h3>
                  <p className="text-sm text-[#F8F4EC]/90 leading-relaxed font-sans">
                    {address.fullAddress}
                  </p>
                  <p className="text-xs text-[#B9AA91]">
                    Landmark: {address.landmark} ({address.building})
                  </p>
                </div>
              </div>

              {/* Plus Code Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-[#C99A43]/20 bg-[#17130E]">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#B9AA91] block">
                    Google Maps Plus Code
                  </span>
                  <span className="font-mono text-sm font-bold text-[#E7C477]">
                    {address.plusCode}
                  </span>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-[#E7C477] via-[#C99A43] to-[#9B7428] text-[#080808] rounded hover:brightness-110 transition-all shadow-[0_0_15px_rgba(201,154,67,0.3)]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Available Services (Listed on Google Profile) */}
            <div className="rounded-2xl border border-[#C99A43]/20 bg-[#080808] p-7 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#C99A43]" />
                <h3 className="font-serif text-lg text-[#F8F4EC]">
                  Available Services &amp; Options
                </h3>
              </div>
              <p className="text-xs text-[#B9AA91]">
                Service accommodations registered on our official business profile:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {services.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-start gap-2.5 p-3 rounded-lg border border-[#C99A43]/15 bg-[#17130E]/60"
                  >
                    <div className="h-4 w-4 rounded-full bg-[#C99A43]/20 text-[#E7C477] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#F8F4EC] block">
                        {s.label}
                      </span>
                      <span className="text-[11px] text-[#B9AA91] leading-tight block">
                        {s.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Exact Opening Hours Component */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#C99A43]/30 bg-[#080808] p-7 sm:p-8 space-y-6 shadow-xl sticky top-28">
              <div className="flex items-center justify-between pb-4 border-b border-[#C99A43]/20">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#C99A43]/15 text-[#E7C477]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#F8F4EC]">
                      Opening Hours
                    </h3>
                    <span className="text-xs text-[#B9AA91]">
                      Official Schedule
                    </span>
                  </div>
                </div>
              </div>

              {/* Exact Days List */}
              <div className="divide-y divide-[#C99A43]/10">
                {hours.map((item) => (
                  <div
                    key={item.day}
                    className="py-3 flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-[#F8F4EC] tracking-wide">
                      {item.day}
                    </span>
                    <span className="font-mono text-xs text-[#E7C477] tracking-wider font-semibold">
                      {item.open} – {item.close}
                    </span>
                  </div>
                ))}
              </div>

              {/* Verified Schedule Note */}
              <div className="pt-2">
                <p className="text-[11px] text-[#877B68] leading-relaxed">
                  * Note: Wednesday service concludes at 10:30 PM. All other days operate from 7:00 AM until 11:30 PM. Operating status subject to local festivals and public holidays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
