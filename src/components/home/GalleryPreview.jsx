import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { useData } from '../../context/DataContext';

export default function GalleryPreview() {
  const { gallery } = useData();
  const preview = gallery.items.slice(0, 6);

  return (
    <Section
      eyebrow="Gallery"
      title="A glimpse of the road ahead"
      subtitle="Our fleet, our trips, our customers — and the destinations in between."
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {preview.map((img, i) => (
          <FadeIn key={img.id} index={i} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <Link to="/gallery" className="block h-full overflow-hidden rounded-xl group relative">
              <img
                src={img.image}
                alt={img.title}
                loading="lazy"
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                  i === 0 ? 'h-full min-h-[220px]' : 'h-32 sm:h-36'
                }`}
              />
              <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-colors" />
            </Link>
          </FadeIn>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/gallery" className="btn-ghost">
          View Full Gallery
          <ArrowRight size={16} />
        </Link>
      </div>
    </Section>
  );
}
