import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Compact hero banner used at the top of inner pages (Fleet, Pricing, etc.)
 * Shares the road-line signature motif with the homepage hero.
 */
export default function PageHero({ title, subtitle, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-brand-gradient pt-28 pb-12 sm:pt-36 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, transparent 0 18px, rgba(255,255,255,0.6) 18px 20px)',
        }}
        aria-hidden="true"
      />
      <div className="container-app relative text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2.5 sm:mt-3 text-white/85 max-w-xl mx-auto text-xs sm:text-base leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        {crumbs.length > 0 && (
          <div className="mt-4 sm:mt-5 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-white/80 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <ChevronRight size={14} />
                <span className="text-white">{c}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
