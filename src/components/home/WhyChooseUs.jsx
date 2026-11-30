import { ShieldCheck, Wallet, Clock, Car } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { whyChooseUs } from '../../data/hero';

const iconMap = { ShieldCheck, Wallet, Clock, Car };

export default function WhyChooseUs() {
  return (
    <Section
      eyebrow="Why Choose Us"
      title="Built on trust, mile after mile"
      subtitle="Two decades of getting people where they're going, safely and on time."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {whyChooseUs.map((item, i) => {
          const Icon = iconMap[item.icon] || ShieldCheck;
          return (
            <FadeIn key={item.id} index={i}>
              <div className="text-center px-2">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft mb-4">
                  <Icon size={26} />
                </div>
                <h3 className="font-semibold text-darkText dark:text-white mb-1.5">{item.title}</h3>
                <p className="text-sm body-muted">{item.description}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
