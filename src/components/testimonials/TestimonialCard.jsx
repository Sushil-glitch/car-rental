import { Quote } from 'lucide-react';
import StarRating from '../common/StarRating';
import Badge from '../common/Badge';

export default function TestimonialCard({ review }) {
  return (
    <div className="card h-full p-6 flex flex-col">
      <Quote size={28} className="text-secondary/30 mb-3" />
      <p className="text-sm text-darkText dark:text-slate-200 leading-relaxed flex-1">“{review.review}”</p>
      <div className="mt-5 flex items-center gap-3 pt-4 border-t border-borderClr dark:border-slate-700">
        <img src={review.photo} alt={review.name} className="h-11 w-11 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="font-semibold text-sm text-darkText dark:text-white truncate">{review.name}</p>
          <StarRating rating={review.rating} size={13} />
        </div>
        <span className="ml-auto shrink-0">
          <Badge variant="neutral">{review.tripType}</Badge>
        </span>
      </div>
    </div>
  );
}
