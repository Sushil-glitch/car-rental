import { Fuel, Gauge, Users, CheckCircle2, Calendar } from 'lucide-react';

function CabIllustration({ filterCategory }) {
  if (filterCategory === 'Van') {
    return (
      <svg viewBox="0 0 240 100" className="w-44 h-20 text-darkText dark:text-slate-100" aria-hidden="true">
        <rect x="26" y="24" width="182" height="48" rx="10" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="3" />
        <path d="M40 24h142l22 20v28H26V34a10 10 0 0 1 14-10z" fill="none" stroke="currentColor" strokeWidth="3" />
        <rect x="44" y="34" width="32" height="16" rx="3" fill="#FFC400" opacity="0.8" />
        <rect x="84" y="34" width="32" height="16" rx="3" fill="#FFC400" opacity="0.8" />
        <rect x="124" y="34" width="32" height="16" rx="3" fill="#FFC400" opacity="0.8" />
        <circle cx="68" cy="74" r="11" fill="#111214" stroke="#FFC400" strokeWidth="3" />
        <circle cx="176" cy="74" r="11" fill="#111214" stroke="#FFC400" strokeWidth="3" />
      </svg>
    );
  }
  if (filterCategory === 'SUV/MPV') {
    return (
      <svg viewBox="0 0 240 100" className="w-44 h-20 text-darkText dark:text-slate-100" aria-hidden="true">
        <path d="M24 54l12-26h118l28 18 28 8v20H24V54z" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="3" />
        <rect x="94" y="16" width="26" height="9" rx="3" fill="#FFC400" />
        <path d="M52 34h42v16H44l8-16zm52 0h42l14 16h-56V34z" fill="#FFC400" opacity="0.85" />
        <circle cx="66" cy="74" r="11" fill="#111214" stroke="#FFC400" strokeWidth="3" />
        <circle cx="174" cy="74" r="11" fill="#111214" stroke="#FFC400" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 100" className="w-44 h-20 text-darkText dark:text-slate-100" aria-hidden="true">
      <path d="M22 58l20-8 26-20h82l32 20 34 8v16H22V58z" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="3" />
      <rect x="96" y="20" width="26" height="8" rx="3" fill="#FFC400" />
      <path d="M72 34h36v16H58l14-16zm44 0h32l18 16h-50V34z" fill="#FFC400" opacity="0.85" />
      <circle cx="68" cy="74" r="11" fill="#111214" stroke="#FFC400" strokeWidth="3" />
      <circle cx="174" cy="74" r="11" fill="#111214" stroke="#FFC400" strokeWidth="3" />
    </svg>
  );
}

export default function CarGalleryCard({ vehicle, onBookCab }) {
  return (
    <div className="card card-hover overflow-hidden flex flex-col h-full">
      {/* Generic Cab Illustration Header */}
      <div className="relative h-44 w-full bg-bgLight dark:bg-[#111214] border-b border-borderClr dark:border-slate-800 flex flex-col items-center justify-center p-4">
        <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-darkText">
          {vehicle.type}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-secondary/90 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F2]">
          Photo coming soon
        </span>
        <CabIllustration filterCategory={vehicle.filterCategory} />
        <p className="mt-1 text-[11px] font-medium text-gray dark:text-slate-400">
          Generic {vehicle.type} illustration · Photo coming soon
        </p>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-bold text-lg text-darkText dark:text-white">
            {vehicle.name}
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full shrink-0">
            <CheckCircle2 size={12} /> Driver included
          </span>
        </div>

        <p className="text-xs sm:text-sm body-muted mb-4">{vehicle.description}</p>

        <div className="grid grid-cols-3 gap-2 text-xs text-darkText dark:text-slate-200 mb-5 bg-bgLight dark:bg-[#111214] p-3 rounded-xl border border-borderClr/60 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-gray shrink-0" />
            <span>{vehicle.seats} seats</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel size={14} className="text-gray shrink-0" />
            <span className="truncate">{vehicle.fuel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge size={14} className="text-gray shrink-0" />
            <span className="truncate">{vehicle.transmission}</span>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-borderClr dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[11px] text-gray uppercase tracking-wider font-semibold block">
                Outstation
              </span>
              <span className="font-heading text-xl font-bold text-darkText dark:text-white">
                ₹{vehicle.pricePerKm}
                <span className="text-xs font-normal text-gray"> / km</span>
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-gray uppercase tracking-wider font-semibold block">
                Per day
              </span>
              <span className="font-heading text-base font-bold text-darkText dark:text-white">
                ₹{vehicle.perDay.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBookCab(vehicle.name)}
            className="btn-primary w-full !py-2.5 text-xs sm:text-sm"
          >
            <Calendar size={15} />
            Book this cab
          </button>
        </div>
      </div>
    </div>
  );
}
