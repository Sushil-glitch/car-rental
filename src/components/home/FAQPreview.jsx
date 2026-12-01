import Section from '../common/Section';
import FAQAccordion from '../faq/FAQAccordion';
import { useData } from '../../context/DataContext';

export default function FAQPreview() {
  const { faqs } = useData();

  return (
    <Section
      id="faq"
      className="scroll-mt-20"
      eyebrow="FAQ"
      title="Questions, answered"
      subtitle="Everything you need to know before booking your cab."
      containerClassName="max-w-3xl"
    >
      <FAQAccordion items={faqs.items} />
    </Section>
  );
}
