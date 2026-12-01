import { Plane, MapPin, Briefcase, Heart, Route, Bus, Gem, Calendar, Award, Users, ShieldCheck } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import Section from '../components/common/Section';
import FadeIn from '../components/common/FadeIn';
import { useData } from '../context/DataContext';
import { services } from '../data/hero';

const serviceIcons = {
  Plane,
  MapPin,
  Briefcase,
  Heart,
  Route,
  Bus,
  Gem,
};

export default function About() {
  const { businessInfo } = useData();

  return (
    <>
      <PageHero
        title="About MetroDrive Taxi & Travels"
        subtitle={`Serving travellers across South India since ${businessInfo.foundedYear}`}
        crumbs={['About']}
      />

      {/* When We Started Section */}
      <Section eyebrow="When We Started" title={`Our Journey Since ${businessInfo.foundedYear}`}>
        <div className="max-w-4xl mx-auto space-y-6">
          <FadeIn>
            <div className="card p-8 sm:p-10 border-l-4 border-l-primary bg-white dark:bg-slate-900/60 shadow-sm">
              <div className="flex items-center gap-3 mb-4 text-primary font-semibold text-lg sm:text-xl">
                <Calendar className="shrink-0" size={24} />
                <span>Established in {businessInfo.foundedYear}</span>
              </div>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                <p>
                  {businessInfo.companyName} was founded in {businessInfo.foundedYear} with a simple mission: to provide comfortable, safe, and dependable taxi travel for every customer. Starting with a single cab and an unyielding commitment to punctuality, we built our reputation ride by ride.
                </p>
                <p>
                  Over the past two decades, what began as a humble taxi service has grown into a trusted travel company serving thousands of happy passengers across Bengaluru and South India. Despite our growth, our core values remain unchanged — professional chauffeurs, transparent fares with zero hidden fees, and round-the-clock customer support.
                </p>
                <p>
                  Whether it is an early morning airport pickup, a family vacation to the hills, or a corporate conference convoy, we treat every journey with the highest level of care and personal dedication.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Key Milestone Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <FadeIn delay={0.1}>
              <div className="card p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                  <Award size={22} />
                </div>
                <h4 className="font-bold text-darkText dark:text-white text-lg">24+ Years</h4>
                <p className="text-xs body-muted mt-1">Excellence in road travel</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="card p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                  <Users size={22} />
                </div>
                <h4 className="font-bold text-darkText dark:text-white text-lg">50,000+</h4>
                <p className="text-xs body-muted mt-1">Satisfied Passengers</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="card p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                  <ShieldCheck size={22} />
                </div>
                <h4 className="font-bold text-darkText dark:text-white text-lg">100% Verified</h4>
                <p className="text-xs body-muted mt-1">Courteous & expert drivers</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* Services Provided Section */}
      <Section
        className="bg-slate-50 dark:bg-slate-900/40"
        eyebrow="What We Do"
        title="Services Provided"
        align="center"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((srv, i) => {
            const Icon = serviceIcons[srv.icon] || Plane;
            return (
              <FadeIn key={srv.id} index={i}>
                <div className="card card-hover h-full p-6 text-left flex flex-col justify-between">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white mb-4 shadow-sm">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-bold text-lg text-darkText dark:text-white mb-2">{srv.title}</h3>
                    <p className="text-sm body-muted leading-relaxed">{srv.description}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>
    </>
  );
}
