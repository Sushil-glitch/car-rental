import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Filter, Car } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import EmptyState from '../components/ui/EmptyState';
import CorporateCTABanner from '../components/gallery/CorporateCTABanner';
import CarGalleryCard from '../components/gallery/CarGalleryCard';
import FadeIn from '../components/common/FadeIn';
import { useData } from '../context/DataContext';

export default function Gallery() {
  const { vehicles } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Lightbox Modal state for expanding photos
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: '',
  });

  const categories = useMemo(() => {
    const list = vehicles.items.map((v) => v.category);
    return ['All', ...new Set(list)];
  }, [vehicles.items]);

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'All') return vehicles.items;
    return vehicles.items.filter((v) => v.category === selectedCategory);
  }, [vehicles.items, selectedCategory]);

  const handleOpenLightbox = (imagesList, startIndex, title) => {
    setLightbox({
      isOpen: true,
      images: imagesList,
      currentIndex: startIndex,
      title: title || 'Car Photo',
    });
  };

  const handleCloseLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  const handleNextLightbox = () => {
    setLightbox((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length,
    }));
  };

  const handlePrevLightbox = () => {
    setLightbox((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
    }));
  };

  return (
    <>
      <PageHero
        title="Vehicle Showcase & Gallery"
        subtitle="Explore our verified cars, 4-photo previews, specs & corporate rental options"
        crumbs={['Gallery']}
      />

      <section className="section-py bg-bgLight/50 dark:bg-slate-900/50">
        <div className="container-app">

          {/* CTA Banner: Corporate Services & Daily/Monthly/Weekly Rentals */}
          <CorporateCTABanner />

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-3">
              <Car size={14} />
              Our Vehicle Cards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-darkText dark:text-white">
              Explore Available Vehicles & Rates
            </h2>
            <p className="text-sm text-gray dark:text-slate-300 mt-2">
              Select any car to preview 4 high-resolution angle photos, specs (Model, Fuel, Transmission), and flexible rental options.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto py-1 px-1 mb-8 sm:mb-10 custom-scrollbar-thin">
            <span className="text-xs text-gray font-medium flex items-center gap-1 shrink-0 mr-1">
              <Filter size={14} /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-md scale-105'
                    : 'bg-white dark:bg-slate-800 text-gray hover:text-primary border border-borderClr dark:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Vehicle Cards Grid */}
          {filteredVehicles.length === 0 ? (
            <EmptyState title="No vehicles found in this category" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredVehicles.map((vehicle, index) => (
                <FadeIn key={vehicle.id} index={index % 6}>
                  <CarGalleryCard
                    vehicle={vehicle}
                    onOpenLightbox={handleOpenLightbox}
                  />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox.isOpen && (
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-slate-950/92 p-3 sm:p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
          >
            <button
              type="button"
              onClick={handleCloseLightbox}
              aria-label="Close photo view"
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20"
            >
              <X size={22} />
            </button>

            <motion.div
              key={lightbox.currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] w-full flex flex-col items-center justify-center"
            >
              <img
                src={lightbox.images[lightbox.currentIndex]}
                alt={`${lightbox.title} view ${lightbox.currentIndex + 1}`}
                className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              {lightbox.images.length > 1 && (
                <div className="flex items-center justify-between w-full max-w-xs mt-4 gap-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevLightbox();
                    }}
                    aria-label="Previous photo"
                    className="flex items-center gap-1 text-white text-xs font-semibold px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
                  >
                    <ChevronLeft size={18} /> Prev
                  </button>

                  <p className="text-white text-xs font-semibold">
                    {lightbox.currentIndex + 1} / {lightbox.images.length}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextLightbox();
                    }}
                    aria-label="Next photo"
                    className="flex items-center gap-1 text-white text-xs font-semibold px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
                  >
                    Next <ChevronRight size={18} />
                  </button>
                </div>
              )}

              <div className="mt-2 text-center">
                <p className="text-white text-sm sm:text-base font-semibold">{lightbox.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
