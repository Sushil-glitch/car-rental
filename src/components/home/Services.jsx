import {
  Plane,
  MapPin,
  Briefcase,
  Heart,
  Route,
  Bus,
  Gem,
  Map,
} from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { services, siteImages } from '../../data/hero';

const iconMap = { Plane, MapPin, Briefcase, Heart, Route, Bus, Gem, Map };

const serviceHighlights = [
  { label: 'Airport Taxi', image: siteImages.airport },
  { label: 'Local Hourly Taxi', image: siteImages.local },
  { label: 'Outstation Cabs', image: siteImages.outstation },
];

export default function Services() {
  return (
    <Section
      id="services"
      className="scroll-mt-20"
      eyebrow="Our Services"
      title="Taxis built around every Bengaluru journey"
      subtitle="Airport drops, hourly city cabs, outstation tours and corporate travel with verified drivers."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] || Map;
          return (
            <FadeIn key={service.id} index={i}>
              <div className="card card-hover h-full p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-darkText mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="font-heading font-bold text-darkText dark:text-white mb-1.5">
                  {service.title}
                </h3>
                <p className="text-sm body-muted">{service.description}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {serviceHighlights.map((item) => (
          <div
            key={item.label}
            className="relative overflow-hidden rounded-[16px] aspect-[16/10] bg-[#111214] shadow-card"
          >
            <img
              src={item.image.src}
              srcSet={item.image.srcSet}
              sizes="(max-width: 768px) 100vw, 33vw"
              alt={item.image.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/85 via-[#111214]/20 to-transparent" />
            <span className="absolute bottom-3 left-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-darkText">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
