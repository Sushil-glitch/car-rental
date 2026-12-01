import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import QuickBookingForm from './QuickBookingForm';

const HERO_IMG_BASE = 'https://images.unsplash.com/photo-1630717285906-29364ffacea0?auto=format&fit=crop&q=75';

export default function Hero({ selectedCab }) {
  const prefersReduced = useReducedMotion();

  const fadeProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: 'easeOut' },
      };

  return (
    <section
      id="top"
      className="relative bg-[#111214] lg:min-h-[88vh] flex items-center pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-10"
    >
      {/* Background Taxi Photo */}
      <img
        src={`${HERO_IMG_BASE}&w=1920`}
        srcSet={`${HERO_IMG_BASE}&w=768 768w, ${HERO_IMG_BASE}&w=1280 1280w, ${HERO_IMG_BASE}&w=1920 1920w`}
        sizes="100vw"
        alt="Yellow taxi cab waiting in Bengaluru"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Mobile flat 0.65 overlay; Desktop left-to-right gradient 0.82 -> 0.25 so taxi photo shines through */}
      <div
        className="absolute inset-0 bg-[#111214]/65 lg:bg-[linear-gradient(90deg,rgba(17,18,20,0.82)_0%,rgba(17,18,20,0.25)_100%)]"
        aria-hidden="true"
      />

      <div className="container-app relative z-10 w-full">
        <motion.div
          {...fadeProps}
          className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-6 lg:gap-10 items-center"
        >
          {/* 1. Headline & Subline (Top on mobile, Left-top on desktop) */}
          <div className="lg:col-start-1 lg:self-end">
            <p className="font-['Poppins',sans-serif] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFC400] mb-2.5">
              SINCE 2000 · BENGALURU
            </p>

            <h1 className="font-['Poppins',sans-serif] font-bold text-[36px] sm:text-5xl lg:text-[54px] xl:text-[64px] leading-[1.1] tracking-tight text-white">
              Your Bengaluru taxi, <span className="text-[#FFC400]">on time.</span>
            </h1>

            <p className="mt-4 max-w-xl font-['Poppins',sans-serif] text-base sm:text-lg text-[#E5E7EB] leading-relaxed">
              Airport drops, city rides and outstation trips with verified drivers and clear fares.
            </p>
          </div>

          {/* 2. Booking Card (Middle on mobile, Right column spanning both rows on desktop) */}
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:pr-4 xl:pr-0">
            <QuickBookingForm selectedCab={selectedCab} />
          </div>

          {/* 3. Buttons & Trust Points (Below booking card on mobile, Left-bottom on desktop) */}
          <div className="lg:col-start-1 lg:self-start space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:+919000000001"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC400] hover:bg-[#E5B000] text-[#111214] font-bold text-sm sm:text-base px-6 py-3 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#111214]"
              >
                <Phone size={18} />
                Call +91 90000 00001
              </a>

              <a
                href="https://wa.me/919000000001"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/80 bg-[#111214]/40 hover:bg-white hover:text-[#111214] text-white font-semibold text-sm sm:text-base px-6 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFC400]"
              >
                <FaWhatsapp size={18} />
                WhatsApp us
              </a>
            </div>

            <p className="font-['Poppins',sans-serif] text-xs sm:text-sm font-medium text-[#E5E7EB] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Verified drivers</span>
              <span aria-hidden="true" className="text-[#FFC400]">·</span>
              <span>24×7 airport pickups</span>
              <span aria-hidden="true" className="text-[#FFC400]">·</span>
              <span>50,000+ passengers</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
