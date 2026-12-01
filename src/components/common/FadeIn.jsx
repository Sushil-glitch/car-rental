import { motion, useReducedMotion } from 'framer-motion';

/**
 * Generic scroll-reveal wrapper — respects prefers-reduced-motion.
 */
export default function FadeIn({ children, delay = 0, index = 0, y = 18, className = '' }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: delay + index * 0.05 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
