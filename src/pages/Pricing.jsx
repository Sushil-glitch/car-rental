import PageHero from '../components/ui/PageHero';
import Section from '../components/common/Section';
import FadeIn from '../components/common/FadeIn';
import PricingCard from '../components/pricing/PricingCard';
import { useData } from '../context/DataContext';

export default function Pricing() {
  const { pricingCards, pricingTable } = useData();

  return (
    <>
      <PageHero title="Pricing" subtitle="Transparent, honest rates with no hidden charges" crumbs={['Pricing']} />

      <Section eyebrow="Popular Plans" title="Choose the trip that fits">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pricingCards.map((plan, i) => (
            <FadeIn key={plan.id} index={i}>
              <PricingCard plan={plan} />
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        className="bg-white dark:bg-slate-800/40"
        eyebrow="Detailed Rates"
        title="Full pricing breakdown"
        subtitle="Toll, parking, and permit charges are billed separately as actuals."
      >
        <FadeIn>
          <div className="card overflow-x-auto custom-scrollbar-thin">
            <table className="w-full text-xs sm:text-sm min-w-[500px]">
              <thead>
                <tr className="text-left bg-bgLight dark:bg-slate-900/40 text-darkText dark:text-slate-200">
                  <th className="py-3 sm:py-3.5 px-4 sm:px-5 font-semibold">Category</th>
                  <th className="py-3 sm:py-3.5 px-4 sm:px-5 font-semibold">Description</th>
                  <th className="py-3 sm:py-3.5 px-4 sm:px-5 font-semibold text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {pricingTable.map((row) => (
                  <tr key={row.id} className="border-t border-borderClr dark:border-slate-700">
                    <td className="py-3 sm:py-3.5 px-4 sm:px-5 font-semibold text-darkText dark:text-white">{row.category}</td>
                    <td className="py-3 sm:py-3.5 px-4 sm:px-5 body-muted text-xs sm:text-sm">{row.description}</td>
                    <td className="py-3 sm:py-3.5 px-4 sm:px-5 text-right font-semibold text-primary">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
