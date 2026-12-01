import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { howItWorksSteps, siteImages } from '../../data/hero';

export default function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      className="bg-white dark:bg-[#16181C] scroll-mt-20"
      eyebrow="How It Works"
      title="Three simple steps to your ride"
      subtitle="No app download needed — send your trip details and ride with a verified driver."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {howItWorksSteps.map((item, i) => (
            <FadeIn key={item.step} index={i}>
              <div className="card h-full p-6 flex flex-col">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-heading text-sm font-bold text-darkText mb-4">
                  {item.step}
                </span>
                <h3 className="font-heading font-bold text-base text-darkText dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm body-muted">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[16px] aspect-[16/10] bg-[#111214] shadow-card">
            <img
              src={siteImages.howItWorks.src}
              srcSet={siteImages.howItWorks.srcSet}
              sizes="(max-width: 1024px) 100vw, 40vw"
              alt={siteImages.howItWorks.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
