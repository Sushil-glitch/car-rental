import PageHero from '../components/ui/PageHero';
import Section from '../components/common/Section';
import FadeIn from '../components/common/FadeIn';
import TestimonialCard from '../components/testimonials/TestimonialCard';
import { useData } from '../context/DataContext';

export default function Testimonials() {
  const { testimonials } = useData();
  const avg =
    testimonials.items.reduce((sum, t) => sum + t.rating, 0) / (testimonials.items.length || 1);

  return (
    <>
      <PageHero title="Customer Testimonials" subtitle="Real experiences from real trips" crumbs={['Testimonials']} />

      <Section
        eyebrow="Rated by our riders"
        title={`${avg.toFixed(1)} / 5 average rating`}
        subtitle={`Based on ${testimonials.items.length} verified customer reviews`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.items.map((review, i) => (
            <FadeIn key={review.id} index={i}>
              <TestimonialCard review={review} />
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
