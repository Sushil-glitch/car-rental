import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import PricingCard from '../pricing/PricingCard';
import { useData } from '../../context/DataContext';

export default function PricingHighlights() {
  const { pricingCards } = useData();

  return (
    <Section
      className="bg-white dark:bg-slate-800/40"
      eyebrow="Transparent Pricing"
      title="Simple, honest rates"
      subtitle="No surprise charges at drop-off — see exactly what you pay before you book."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {pricingCards.map((plan, i) => (
          <FadeIn key={plan.id} index={i}>
            <PricingCard plan={plan} />
          </FadeIn>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/pricing" className="btn-ghost">
          View Full Pricing
          <ArrowRight size={16} />
        </Link>
      </div>
    </Section>
  );
}
