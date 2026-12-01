import { Link } from 'react-router-dom';
import { Building2, Calendar, ShieldCheck, Phone, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function CorporateCTABanner() {
  const { businessInfo } = useData();

  return (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-slate-900 via-primary-dark to-slate-900 text-white p-5 sm:p-8 lg:p-10 shadow-2xl mb-8 sm:mb-12 border border-white/10">
      {/* Decorative background glow */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
        <div className="max-w-2xl space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-secondary backdrop-blur-md border border-white/10">
            <Building2 size={14} />
            <span>Corporate & Business Solutions</span>
          </div>

          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Need Corporate Taxi Services or Regular Travel Plans?
          </h2>

          <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
            We offer tailored <strong className="text-white">Daily, Weekly, and Monthly</strong> cab packages for businesses, employee commutes, executive travel, and family outstation trips with dedicated chauffeurs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-2">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <Building2 size={16} className="text-secondary shrink-0" />
              <span>Corporate Travel &amp; VIP Chauffeurs</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <Calendar size={16} className="text-secondary shrink-0" />
              <span>Flexible Daily, Weekly &amp; Monthly Plans</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <ShieldCheck size={16} className="text-secondary shrink-0" />
              <span>Sanitized &amp; Verified Taxis</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <Phone size={16} className="text-secondary shrink-0" />
              <span>24/7 Priority Corporate Dispatch</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
          <Link
            to="/contact"
            className="btn-accent text-center !py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-semibold shadow-lg hover:shadow-secondary/25 transition-all flex items-center justify-center gap-2"
          >
            <span>Book Corporate Cab Package</span>
            <ArrowRight size={16} />
          </Link>
          <a
            href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
            className="btn-ghost !border-white/20 text-white hover:bg-white/10 text-center !py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Phone size={16} />
            <span>Call Corporate Desk</span>
          </a>
        </div>
      </div>
    </div>
  );
}
