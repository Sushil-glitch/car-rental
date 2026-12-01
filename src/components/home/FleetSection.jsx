import { useMemo, useState } from 'react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import CarGalleryCard from '../gallery/CarGalleryCard';
import { useData } from '../../context/DataContext';

const filterChips = ['All', 'Sedan', 'SUV/MPV', 'Van'];

export default function FleetSection({ onBookCab }) {
  const { vehicles } = useData();
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return vehicles.items;
    return vehicles.items.filter((v) => v.filterCategory === filter);
  }, [vehicles.items, filter]);

  return (
    <Section
      id="fleet"
      className="bg-white dark:bg-[#16181C] scroll-mt-20"
      eyebrow="Our Fleet"
      title="Choose your cab"
      subtitle="Every taxi comes with a verified driver. Pick a category to filter or click Book this cab to pre-fill your trip."
    >
      <div className="flex items-center justify-center gap-2 flex-wrap mb-8" role="group" aria-label="Filter fleet by cab type">
        {filterChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setFilter(chip)}
            className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              filter === chip
                ? 'bg-primary text-darkText shadow-soft'
                : 'bg-bgLight dark:bg-[#111214] text-gray dark:text-slate-300 hover:text-darkText border border-borderClr dark:border-slate-700'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vehicle, index) => (
          <FadeIn key={vehicle.id} index={index % 6}>
            <CarGalleryCard vehicle={vehicle} onBookCab={onBookCab} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
