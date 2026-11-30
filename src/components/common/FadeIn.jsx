import { motion } from 'framer-motion';

/**
 * Generic scroll-reveal wrapper — fade + slide up, staggered by index.
 */
export default function FadeIn({ children, delay = 0, index = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: delay + index * 0.08 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
