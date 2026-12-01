import { useEffect, useState } from 'react';
import { Menu, X, Phone, Car, Sun, Moon } from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { id: 'services', label: 'Services' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'fares', label: 'Fares' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerOffset = 84;
  const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
}

export default function Navbar() {
  const scrolled = useScrollTop(24);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('services');
  const { businessInfo } = useData();
  const { mode, toggle } = useTheme();
  const solid = scrolled || open;

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    setActiveId(id);
    window.history.replaceState(null, '', `/#${id}`);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        solid
          ? 'bg-white/95 dark:bg-[#111214]/95 backdrop-blur-md shadow-card py-2.5 border-b border-borderClr/60 dark:border-slate-800'
          : 'bg-[#111214]/80 backdrop-blur-sm py-3.5'
      }`}
    >
      <nav className="container-app flex items-center justify-between gap-3" aria-label="Primary navigation">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="flex items-center gap-2.5 shrink-0"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-primary text-darkText shadow-soft">
            <Car size={20} />
          </span>
          <span className={`leading-tight ${solid ? 'text-darkText dark:text-white' : 'text-white'}`}>
            <span className="block font-heading text-sm sm:text-base font-bold tracking-tight">
              {businessInfo.companyName}
            </span>
            <span className="block text-[10px] sm:text-xs font-medium uppercase tracking-widest opacity-80">
              {businessInfo.city} · Since {businessInfo.foundedYear}
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-darkText font-semibold'
                    : solid
                    ? 'text-darkText/80 dark:text-slate-200 hover:bg-bgLight dark:hover:bg-slate-800'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              solid
                ? 'border-borderClr text-darkText dark:border-slate-700 dark:text-slate-200 hover:bg-bgLight dark:hover:bg-slate-800'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors ${
              solid
                ? 'border-borderClr bg-bgLight text-darkText hover:border-darkText dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Phone size={14} className="text-primary" />
            <span>{businessInfo.phone}</span>
          </a>

          <a
            href="#book-form"
            onClick={(e) => handleNavClick(e, 'book-form')}
            className="btn-primary !py-2 !px-4 text-xs"
          >
            Book a Taxi
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggle}
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              solid ? 'text-darkText dark:text-white' : 'text-white'
            }`}
          >
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className={`rounded-lg p-2 ${solid ? 'text-darkText dark:text-white' : 'text-white'}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-white dark:bg-[#111214] shadow-card border-t border-borderClr dark:border-slate-800">
          <div className="container-app py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeId === link.id
                    ? 'bg-primary text-darkText font-semibold'
                    : 'text-darkText dark:text-slate-200 hover:bg-bgLight dark:hover:bg-slate-800'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-borderClr dark:border-slate-800 grid grid-cols-2 gap-2">
              <a
                href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                className="btn-ghost !py-2.5 text-xs justify-center"
              >
                <Phone size={14} />
                Call
              </a>
              <a
                href="#book-form"
                onClick={(e) => handleNavClick(e, 'book-form')}
                className="btn-primary !py-2.5 text-xs justify-center"
              >
                Book a Taxi
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
