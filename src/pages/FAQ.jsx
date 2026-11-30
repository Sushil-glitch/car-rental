import { useMemo, useState } from 'react';
import PageHero from '../components/ui/PageHero';
import FAQAccordion from '../components/faq/FAQAccordion';
import { useData } from '../context/DataContext';

export default function FAQ() {
  const { faqs } = useData();
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => ['All', ...new Set(faqs.items.map((f) => f.category))], [faqs.items]);
  const filtered = useMemo(
    () => (category === 'All' ? faqs.items : faqs.items.filter((f) => f.category === category)),
    [faqs.items, category]
  );

  return (
    <>
      <PageHero title="Frequently Asked Questions" subtitle="Everything you need to know before you book" crumbs={['FAQ']} />

      <section className="section-py">
        <div className="container-app max-w-3xl">
          <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  category === cat ? 'bg-primary text-white' : 'bg-bgLight dark:bg-slate-800 text-gray hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <FAQAccordion items={filtered} />
        </div>
      </section>
    </>
  );
}
