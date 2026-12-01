import { Building2, Briefcase, FileSpreadsheet, Phone, Users } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { useData } from '../../context/DataContext';
import { siteImages } from '../../data/hero';

const corporateFeatures = [
  { icon: Users, label: 'Employee transport' },
  { icon: Briefcase, label: 'Client pickups' },
  { icon: Building2, label: 'Monthly contracts' },
  { icon: FileSpreadsheet, label: 'Consolidated billing' },
];

export default function CorporateCTABanner() {
  const { businessInfo } = useData();

  return (
    <Section
      id="corporate"
      className="bg-white dark:bg-[#16181C] scroll-mt-20"
      eyebrow="Corporate Travel"
      title="Reliable cab partner for your business"
      subtitle="Dedicated vehicles, uniformed chauffeurs and monthly consolidated billing for Bengaluru teams."
    >
      <FadeIn>
        <div className="card overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-[#111214] text-white border-0 shadow-lift">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {corporateFeatures.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 text-sm font-medium text-slate-100"
                >
                  <Icon size={18} className="text-primary shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                className="btn-primary text-xs sm:text-sm"
              >
                <Phone size={16} />
                Call {businessInfo.phone}
              </a>
              <a href="#book-form" className="btn-outline text-xs sm:text-sm">
                Request Corporate Quote
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] bg-[#111214]">
            <img
              src={siteImages.corporate.src}
              srcSet={siteImages.corporate.srcSet}
              sizes="(max-width: 1024px) 100vw, 40vw"
              alt={siteImages.corporate.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
