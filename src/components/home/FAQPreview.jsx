import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '../common/Section';
import FAQAccordion from '../faq/FAQAccordion';
import { useData } from '../../context/DataContext';

export default function FAQPreview() {
  const { faqs } = useData();
  const preview = faqs.items.slice(0, 5);

  return (
    <Section
      className="bg-white dark:bg-slate-800/40"
      eyebrow="FAQ"
      title="Questions, answered"
      subtitle="Everything you need to know before you book."
      containerClassName="max-w-3xl"
    >
      <FAQAccordion items={preview} />
      <div className="text-center mt-10">
        <Link to="/faq" className="btn-ghost">
          View All FAQs
          <ArrowRight size={16} />
        </Link>
      </div>
    </Section>
  );
}
