import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Car } from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';
import { useData } from '../context/DataContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Car Showcase & Gallery' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const scrolled = useScrollTop(30);
  const [open, setOpen] = useState(false);
  const { businessInfo } = useData();
  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid ? 'bg-white/95 backdrop-blur-md shadow-card py-2.5' : 'bg-transparent py-4'
      }`}
    >
      <nav className="container-app flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft">
            <Car size={18} className="sm:w-5 sm:h-5" />
          </span>
          <span className={`leading-tight ${solid ? 'text-darkText dark:text-white' : 'text-white'}`}>
            <span className="block text-xs sm:text-base font-bold tracking-tight">MetroDrive</span>
            <span className="block text-[9px] sm:text-xs font-medium uppercase tracking-widest opacity-80">
              Car Rental Service
            </span>
          </span>
        </Link>

        <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-1.5 2xl:px-3.5 2xl:py-2 rounded-full text-xs 2xl:text-sm font-medium transition-colors ${
                  isActive
                    ? solid
                      ? 'text-primary bg-primary/10'
                      : 'text-white bg-white/15'
                    : solid
                    ? 'text-darkText/80 dark:text-white/80 hover:text-primary hover:bg-primary/5'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden xl:flex items-center gap-2.5">
          <a
            href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all border ${
              solid
                ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Phone size={13} className="text-primary" />
            <span>+91 {businessInfo.phoneDisplay}</span>
          </a>
          <Link to="/contact" className="btn-accent !py-1.5 !px-3.5 text-xs">
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className={`xl:hidden rounded-lg p-2 ${solid ? 'text-darkText dark:text-white' : 'text-white'}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="xl:hidden overflow-hidden bg-white dark:bg-slate-900 shadow-card border-b border-slate-100 dark:border-slate-800"
          >
            <div className="container-app py-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-darkText dark:text-slate-200 hover:bg-bgLight dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="flex flex-col gap-2 pt-3 mt-2 border-t border-borderClr dark:border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
                  >
                    <Phone size={14} className="text-primary" />
                    <span>Call: {businessInfo.phoneDisplay}</span>
                  </a>
                  <a
                    href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
                  >
                    <Phone size={14} className="text-primary" />
                    <span>Call: {businessInfo.phoneSecondaryDisplay}</span>
                  </a>
                </div>
                <Link to="/contact" onClick={() => setOpen(false)} className="btn-accent !py-2.5 w-full text-center mt-1 text-xs sm:text-sm">
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
