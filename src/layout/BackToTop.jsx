import { ArrowUp } from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';

export default function BackToTop() {
  const visible = useScrollTop(420);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-20 right-4 md:bottom-6 md:left-6 md:right-auto z-40 flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-white shadow-lift hover:bg-primary hover:text-darkText transition-colors border border-white/15"
    >
      <ArrowUp size={18} />
    </button>
  );
}
