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
import { services } from '../../data/hero';

const iconMap = { Plane, MapPin, Briefcase, Heart, Route, Bus, Gem, Map };

export default function Services() {
  return (
    <Section
      eyebrow="What We Offer"
      title="Services built around your journey"
      subtitle="From a 20-minute airport run to a multi-day pilgrimage convoy, one fleet handles it all."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] || Map;
          return (
            <FadeIn key={service.id} index={i}>
              <div className="card card-hover h-full p-6 group">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-darkText dark:text-white mb-1.5">{service.title}</h3>
                <p className="text-sm body-muted">{service.description}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
