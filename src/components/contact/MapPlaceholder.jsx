import { MapPin } from 'lucide-react';

export default function MapPlaceholder({ mapEmbedUrl, address }) {
  return (
    <div className="relative h-72 lg:h-full min-h-[280px] rounded-2xl overflow-hidden shadow-card border border-borderClr dark:border-slate-700">
      {mapEmbedUrl ? (
        <iframe
          title="Our location"
          src={mapEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bgLight dark:bg-slate-800 text-gray">
          <MapPin size={28} />
          <p className="text-sm px-6 text-center">{address}</p>
        </div>
      )}
    </div>
  );
}
