import { Award, ShieldCheck, Users } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { useData } from '../../context/DataContext';
import { siteImages } from '../../data/hero';

export default function AboutSection() {
  const { businessInfo } = useData();

  return (
    <Section
      id="about"
      className="scroll-mt-20"
      eyebrow={`Since ${businessInfo.foundedYear}`}
      title="Serving Bengaluru and South India since 2000"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <FadeIn className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[16px] aspect-[4/3] bg-[#111214] shadow-card">
            <img
              src={siteImages.about.src}
              srcSet={siteImages.about.srcSet}
              sizes="(max-width: 1024px) 100vw, 40vw"
              alt={siteImages.about.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </FadeIn>

        <div className="lg:col-span-7 space-y-6">
          <FadeIn>
            <div className="card p-6 sm:p-8 border-l-4 border-l-primary space-y-4 text-sm sm:text-base text-darkText/90 dark:text-slate-200 leading-relaxed">
              <p>
                {businessInfo.companyName} was founded in {businessInfo.foundedYear}, starting with a single vehicle and a commitment to punctual, dependable travel.
              </p>
              <p>
                Since {businessInfo.foundedYear}, we have grown into a trusted taxi service serving Bengaluru and South India — carrying 50,000+ passengers across airport drops, local rides, weddings and outstation tours with verified drivers and clear fares.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FadeIn index={0}>
              <div className="card p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-darkText mb-2.5">
                  <Award size={20} />
                </div>
                <p className="font-heading font-bold text-lg text-darkText dark:text-white">Since 2000</p>
                <p className="text-xs body-muted mt-0.5">Trusted Bengaluru service</p>
              </div>
            </FadeIn>
            <FadeIn index={1}>
              <div className="card p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-darkText mb-2.5">
                  <Users size={20} />
                </div>
                <p className="font-heading font-bold text-lg text-darkText dark:text-white">50,000+</p>
                <p className="text-xs body-muted mt-0.5">Passengers served</p>
              </div>
            </FadeIn>
            <FadeIn index={2}>
              <div className="card p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-darkText mb-2.5">
                  <ShieldCheck size={20} />
                </div>
                <p className="font-heading font-bold text-lg text-darkText dark:text-white">Verified</p>
                <p className="text-xs body-muted mt-0.5">Experienced local chauffeurs</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </Section>
  );
}
