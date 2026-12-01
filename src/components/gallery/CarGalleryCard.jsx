import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Fuel, Gauge, Users, Car, CheckCircle2, Eye, Calendar, Tag } from 'lucide-react';
import Badge from '../common/Badge';

export default function CarGalleryCard({ vehicle, onOpenLightbox }) {
  // Ensure array of 4 images
  const images = vehicle.images && vehicle.images.length === 4
    ? vehicle.images
    : [
        vehicle.image,
        vehicle.image,
        vehicle.image,
        vehicle.image,
      ];

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  return (
    <div className="card card-hover overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800 border border-borderClr dark:border-slate-700/80 shadow-card rounded-2xl group transition-all duration-300">
      {/* Main Image Header */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-900">
        <img
          src={images[activeImgIndex]}
          alt={`${vehicle.name} view ${activeImgIndex + 1}`}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay category badge */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="primary" className="shadow-md">
            {vehicle.category}
          </Badge>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white">
            <Car size={12} /> {vehicle.model}
          </span>
        </div>

        {/* Zoom / Lightbox Trigger Button */}
        {onOpenLightbox && (
          <button
            type="button"
            onClick={() => onOpenLightbox(images, activeImgIndex, vehicle.name)}
            className="absolute top-3 right-3 h-8 w-8 rounded-full bg-slate-900/70 hover:bg-primary text-white flex items-center justify-center transition-colors shadow-md backdrop-blur-md"
            title="View Fullscreen Photo"
            aria-label="View Fullscreen Photo"
          >
            <Eye size={15} />
          </button>
        )}

        {/* 4 Image Thumbnails Grid inside Card */}
        <div className="absolute bottom-2 inset-x-2 bg-slate-950/75 backdrop-blur-md p-1.5 rounded-xl grid grid-cols-4 gap-1.5 border border-white/10">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImgIndex(idx)}
              className={`relative h-10 rounded-lg overflow-hidden border-2 transition-all ${
                activeImgIndex === idx
                  ? 'border-primary ring-2 ring-primary/40 scale-105 z-10'
                  : 'border-white/20 opacity-70 hover:opacity-100 hover:border-white/50'
              }`}
              title={`View Photo ${idx + 1}`}
              aria-label={`Select ${vehicle.name} photo ${idx + 1}`}
            >
              <img
                src={img}
                alt={`${vehicle.name} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[8px] sm:text-[9px] text-white text-center font-medium py-[1px]">
                Photo {idx + 1}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Title and Model */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-bold text-darkText dark:text-white text-lg sm:text-xl leading-snug">
              {vehicle.name}
            </h3>
            <p className="text-xs text-primary font-medium flex items-center gap-1 mt-0.5">
              <Tag size={12} /> Model: {vehicle.model || 'Latest Fleet Model'}
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 shrink-0">
            Verified
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-gray dark:text-slate-300 leading-relaxed mb-4">
          {vehicle.description}
        </p>

        {/* Vehicle Specs Grid: Name, Model, Fuel, Transmission, Seats */}
        <div className="grid grid-cols-2 gap-2 text-xs text-darkText dark:text-slate-200 mb-4 bg-bgLight dark:bg-slate-900/60 p-2.5 sm:p-3 rounded-xl border border-borderClr/60 dark:border-slate-700/50">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Fuel size={14} className="text-primary shrink-0" />
            <span className="truncate"><strong className="font-medium text-gray">Fuel:</strong> {vehicle.fuel}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Gauge size={14} className="text-primary shrink-0" />
            <span className="truncate"><strong className="font-medium text-gray">Trans:</strong> {vehicle.transmission}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Users size={14} className="text-primary shrink-0" />
            <span className="truncate"><strong className="font-medium text-gray">Seats:</strong> {vehicle.seats}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <CheckCircle2 size={14} className="text-primary shrink-0" />
            <span className="truncate"><strong className="font-medium text-gray">Driver:</strong> Yes</span>
          </div>
        </div>

        {/* Day Package Rate Display Box */}
        <div className="mt-auto pt-3 border-t border-borderClr dark:border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[10px] sm:text-[11px] text-gray uppercase tracking-wider font-semibold block">
                Day Package
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-primary dark:text-primary-light">
                {vehicle.rentalPrice || `₹${vehicle.baseFare} / day`}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">
                Outstation Rate
              </span>
              <span className="text-xs font-bold text-darkText dark:text-slate-200">
                ₹{vehicle.pricePerKm}/km
              </span>
            </div>
          </div>

          {/* Rates breakdown tabs / pill */}
          {vehicle.rates && (
            <div className="grid grid-cols-3 gap-1 text-[10px] sm:text-[11px] text-center text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50 px-2 py-1.5 rounded-lg mb-4">
              <span><strong>Day:</strong> {vehicle.rates.daily}</span>
              <span><strong>Wk:</strong> {vehicle.rates.weekly}</span>
              <span><strong>Mo:</strong> {vehicle.rates.monthly}</span>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2">
            <Link
              to="/contact"
              className="btn-primary w-full text-center !py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Calendar size={14} />
              Book This Cab
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
