import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, size = 16, className = '' }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'fill-accent text-accent' : 'fill-transparent text-borderClr'}
        />
      ))}
    </div>
  );
}
