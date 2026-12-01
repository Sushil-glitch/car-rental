import { motion, useReducedMotion } from 'framer-motion';

/**
 * Standard section shell: consistent vertical rhythm + optional eyebrow/heading.
 */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
  containerClassName = '',
  children,
}) {
  const prefersReduced = useReducedMotion();
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  const headerContent = (
    <>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2 className="heading-2">{title}</h2>}
      {subtitle && <p className="body-muted text-base">{subtitle}</p>}
    </>
  );

  return (
    <section id={id} className={`section-py ${className}`}>
      <div className={`container-app ${containerClassName}`}>
        {(eyebrow || title || subtitle) &&
          (prefersReduced ? (
            <div className={`flex flex-col gap-3 max-w-2xl mb-10 ${alignment}`}>{headerContent}</div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className={`flex flex-col gap-3 max-w-2xl mb-10 ${alignment}`}
            >
              {headerContent}
            </motion.div>
          ))}
        {children}
      </div>
    </section>
  );
}
