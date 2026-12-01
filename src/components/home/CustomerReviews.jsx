import Section from '../common/Section';
import TestimonialsCarousel from '../testimonials/TestimonialsCarousel';
import { useData } from '../../context/DataContext';

export default function CustomerReviews() {
  const { testimonials } = useData();

  return (
    <Section
      id="reviews"
      className="bg-white dark:bg-[#16181C] scroll-mt-20"
      eyebrow="Reviews"
      title="What our passengers say"
      subtitle="Feedback from airport, local and outstation cab trips."
      containerClassName="!max-w-full lg:!max-w-7xl"
    >
      <TestimonialsCarousel reviews={testimonials.items} />
    </Section>
  );
}
