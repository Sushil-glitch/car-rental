import Section from '../common/Section';
import TestimonialsCarousel from '../testimonials/TestimonialsCarousel';
import { useData } from '../../context/DataContext';

export default function CustomerReviews() {
  const { testimonials } = useData();

  return (
    <Section
      className="bg-white dark:bg-slate-800/40"
      eyebrow="Testimonials"
      title="What our customers say"
      subtitle="Real reviews from riders across airport, local and outstation trips."
      containerClassName="!max-w-full lg:!max-w-7xl"
    >
      <TestimonialsCarousel reviews={testimonials.items} />
    </Section>
  );
}
