import React from 'react';
import { Clock, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { restaurantConfig } from '@/data/restaurant';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';

export function Contact() {
  const { contact, address } = restaurantConfig;

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#080808] relative">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C99A43]/30 bg-[#17130E]">
            <Sparkles className="h-3 w-3 text-[#E7C477]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C477]">
              CONNECT &amp; ENQUIRE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#F8F4EC]">
            Get in Touch.
          </h2>

          <p className="text-sm md:text-base text-[#B9AA91] leading-relaxed">
            We welcome table reservation enquiries, catering consultations, and guest feedback.
          </p>
        </div>

        {/* Contact Information & Action Center */}
        <div className="max-w-3xl mx-auto rounded-2xl border border-[#C99A43]/30 bg-[#17130E] p-8 sm:p-12 shadow-2xl space-y-8 text-center sm:text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Location Summary */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[#E7C477]">
                <MapPin className="h-4 w-4" />
                <h3 className="font-serif text-base font-semibold">Our Address</h3>
              </div>
              <p className="text-xs text-[#B9AA91] leading-relaxed font-sans">
                {address.fullAddress}
              </p>
            </div>

            {/* Operating Times */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[#E7C477]">
                <Clock className="h-4 w-4" />
                <h3 className="font-serif text-base font-semibold">Service Hours</h3>
              </div>
              <p className="text-xs text-[#B9AA91] leading-relaxed font-sans">
                Open Daily: 7:00 AM – 11:30 PM (Wednesdays until 10:30 PM).
              </p>
            </div>
          </div>

          <div className="h-[1px] w-full bg-[#C99A43]/15" />

          {/* Phone & WhatsApp Communication Policy */}
          <div className="space-y-6">
            {contact.phoneNumber ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl border border-[#C99A43]/30 bg-[#080808]">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#B9AA91] block">
                    Direct Telephone
                  </span>
                  <a
                    href={`tel:${contact.phoneNumber}`}
                    className="font-serif text-lg text-[#E7C477] hover:underline"
                  >
                    {contact.displayPhoneNumber}
                  </a>
                </div>
                <WhatsAppButton />
              </div>
            ) : (
              <div className="p-5 rounded-xl border border-[#C99A43]/20 bg-[#080808]/80 text-center space-y-3">
                <div className="inline-flex p-2 rounded-full bg-[#C99A43]/15 text-[#E7C477]">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-[#F8F4EC]">
                    Direct Telephone Line Verification in Progress
                  </h4>
                  <p className="text-xs text-[#B9AA91] max-w-lg mx-auto mt-1 leading-relaxed">
                    Official phone and WhatsApp ordering numbers will be published immediately once confirmed by the establishment. In the interim, please visit us directly at Angadi Comfort, Lingsugur.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href={restaurantConfig.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-[#E7C477] via-[#C99A43] to-[#9B7428] text-[#080808] rounded hover:brightness-110 transition-all shadow-[0_0_15px_rgba(201,154,67,0.3)]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Navigate to Restaurant</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
