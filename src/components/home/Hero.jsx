import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { Phone } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';

import { heroSlides } from '../../data/hero';
import { useData } from '../../context/DataContext';
import useCountUp from '../../hooks/useCountUp';

function Stat({ stat }) {
  const [ref, value] = useCountUp(stat.value);
  return (
    <div ref={ref} className="text-center">
      <p className="text-2xl sm:text-3xl font-bold text-white">
        {value}
        {stat.suffix}
      </p>
      <p className="text-[11px] sm:text-xs uppercase tracking-wider text-white/70 mt-1">{stat.label}</p>
    </div>
  );
}

export default function Hero() {
  const { businessInfo } = useData();

  return (
    <section className="relative min-h-[560px] h-[88vh] sm:h-[92vh] sm:min-h-[620px] w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="absolute inset-0 h-full w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
              role="img"
              aria-label={slide.heading}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Dark overlay + brand gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/50 to-slate-900/30" />
      <div className="absolute inset-0 bg-brand-gradient-soft mix-blend-multiply opacity-40" />

      {/* Signature route-line motif */}
      <svg className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none" aria-hidden="true">
        <line
          x1="0"
          y1="70%"
          x2="100%"
          y2="55%"
          stroke="#F4A261"
          strokeWidth="2"
          strokeDasharray="14 14"
          className="animate-dash"
        />
      </svg>

      <div className="relative z-10 flex h-full items-center pt-20 sm:pt-24 pb-20 sm:pb-24">
        <div className="container-app">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow text-white/90 mb-3 sm:mb-4 text-xs sm:text-sm"
          >
            Trusted since {businessInfo.foundedYear} · {businessInfo.address.split(',').slice(-2).join(',').trim()}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white"
          >
            Reliable Taxi &amp; Travel Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-3 sm:mt-5 max-w-xl text-sm sm:text-lg text-white/85 leading-relaxed"
          >
            {businessInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a href={`tel:${businessInfo.phone.replace(/\s/g, '')}`} className="btn-accent text-xs sm:text-sm py-2.5 sm:py-3 px-5 sm:px-6">
              <Phone size={16} className="sm:w-4 sm:h-4" />
              Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.46 }}
            className="mt-8 sm:mt-12 grid max-w-lg grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 border-t border-white/15 pt-6 sm:pt-8"
          >
            {businessInfo.stats.map((stat) => (
              <Stat key={stat.id} stat={stat} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
