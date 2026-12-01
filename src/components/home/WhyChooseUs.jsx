import { ShieldCheck, Wallet, Clock, Car } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { whyChooseUs, siteImages } from '../../data/hero';
import { useData } from '../../context/DataContext';

const iconMap = { ShieldCheck, Wallet, Clock, Car };

export default function WhyChooseUs() {
  const { businessInfo } = useData();

  return (
    <Section
      id="why-us"
      className="scroll-mt-20"
      eyebrow="Why MetroDrive Taxi"
      title="Dependable Bengaluru cabs, mile after mile"
      subtitle={`Serving passengers across Bengaluru and South India since ${businessInfo.foundedYear}.`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {whyChooseUs.map((item, i) => {
          const Icon = iconMap[item.icon] || ShieldCheck;
          return (
            <FadeIn key={item.id} index={i}>
              <div className="card p-6 h-full text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-darkText shadow-soft mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="font-heading font-bold text-darkText dark:text-white mb-1.5">{item.title}</h3>
                <p className="text-sm body-muted">{item.description}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* 24x7 Airport Night Band */}
      <FadeIn delay={0.1} className="mt-10">
        <div className="relative overflow-hidden rounded-[16px] bg-[#111214] text-white min-h-[220px] flex items-center p-6 sm:p-10 shadow-card">
          <img
            src={siteImages.nightAirport.src}
            srcSet={siteImages.nightAirport.srcSet}
            sizes="100vw"
            alt={siteImages.nightAirport.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111214] via-[#111214]/85 to-[#111214]/40" />
          <div className="relative z-10 max-w-xl">
            <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-darkText mb-3">
              Airport Pickups 24×7
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Early morning or midnight flight? Your airport taxi is ready.
            </h3>
            <p className="mt-2 text-sm text-slate-200">
              Regular city desk hours are Mon–Sat 6 AM–11 PM and Sun 7 AM–10 PM, with airport pickups running 24×7.
            </p>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
