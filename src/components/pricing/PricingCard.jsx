import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Badge from '../common/Badge';

export default function PricingCard({ plan }) {
  return (
    <div
      className={`card overflow-hidden flex flex-col h-full relative ${
        plan.popular ? 'ring-2 ring-secondary shadow-lift lg:-translate-y-3' : ''
      }`}
    >
      {plan.popular && (
        <span className="absolute top-4 right-4 z-10">
          <Badge variant="secondary">Most Popular</Badge>
        </span>
      )}
      <div className="h-44 overflow-hidden">
        <img
          src={plan.image}
          alt={plan.title}
          loading="lazy"
          className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-darkText dark:text-white">{plan.title}</h3>
        <p className="mt-1 text-2xl font-bold text-primary">{plan.priceLabel}</p>
        <p className="mt-2 text-sm body-muted">{plan.description}</p>
        <ul className="mt-4 space-y-2 flex-1">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-darkText dark:text-slate-300">
              <Check size={16} className="mt-0.5 shrink-0 text-success" />
              {f}
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn-primary mt-6 w-full">
          Book Now
        </Link>
      </div>
    </div>
  );
}
