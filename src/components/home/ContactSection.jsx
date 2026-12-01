import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation, ArrowUpRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import MapPlaceholder from '../contact/MapPlaceholder';
import { useData } from '../../context/DataContext';
import { siteImages } from '../../data/hero';

export default function ContactSection() {
  const { businessInfo } = useData();
  const waMessage = encodeURIComponent(`Hi ${businessInfo.companyName}! I'd like to enquire about a taxi booking.`);

  return (
    <>
      {/* Final Call to Action Banner */}
      <section className="relative bg-[#111214] text-white overflow-hidden">
        <img
          src={siteImages.finalCta.src}
          srcSet={siteImages.finalCta.srcSet}
          sizes="100vw"
          alt={siteImages.finalCta.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#111214]/70" />
        <div className="container-app relative z-10 py-14 sm:py-20 text-center">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight max-w-2xl mx-auto">
            Ready to book your Bengaluru taxi?
          </h2>
          <p className="mt-3 text-slate-200 max-w-xl mx-auto text-sm sm:text-base">
            Call us or message on WhatsApp with your pickup details and we will share your cab and driver info.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${businessInfo.whatsapp}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs sm:text-sm"
            >
              <FaWhatsapp size={17} />
              Book on WhatsApp
            </a>
            <a
              href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
              className="btn-outline text-xs sm:text-sm"
            >
              <Phone size={16} />
              Call {businessInfo.phone}
            </a>
          </div>
        </div>
      </section>

      <Section
        id="contact"
        className="bg-white dark:bg-[#16181C] scroll-mt-20"
        eyebrow="Contact"
        title="Reach our Bengaluru dispatch"
        subtitle="Call, message on WhatsApp or write to us for airport, local and outstation cab bookings."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <FadeIn index={0}>
            <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-primary">
              <div>
                <h3 className="font-heading font-bold text-lg text-darkText dark:text-white mb-1">Call Us</h3>
                <p className="text-xs body-muted mb-4">Speak directly with our dispatch desk</p>
              </div>
              <div className="space-y-2.5">
                <a
                  href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-center justify-between rounded-xl bg-bgLight dark:bg-[#111214] p-3 text-sm font-semibold text-darkText dark:text-white hover:bg-primary hover:text-darkText transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Phone size={15} />
                    {businessInfo.phone}
                  </span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`}
                  className="flex items-center justify-between rounded-xl bg-bgLight dark:bg-[#111214] p-3 text-sm font-semibold text-darkText dark:text-white hover:bg-primary hover:text-darkText transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Phone size={15} />
                    {businessInfo.phoneSecondary}
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn index={1}>
            <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-[#25D366]">
              <div>
                <h3 className="font-heading font-bold text-lg text-darkText dark:text-white mb-1">WhatsApp</h3>
                <p className="text-xs body-muted mb-4">Send pickup, drop and date for fast quotes</p>
              </div>
              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/${businessInfo.whatsapp}?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-3 text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle size={15} />
                    {businessInfo.phone}
                  </span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href={`https://wa.me/${businessInfo.whatsappSecondary}?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-3 text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle size={15} />
                    {businessInfo.phoneSecondary}
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn index={2}>
            <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-secondary dark:border-t-slate-600">
              <div>
                <h3 className="font-heading font-bold text-lg text-darkText dark:text-white mb-1">Email &amp; Hours</h3>
                <p className="text-xs body-muted mb-4">Corporate enquiries and itineraries</p>
              </div>
              <div className="space-y-3">
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="flex items-center justify-between rounded-xl bg-bgLight dark:bg-[#111214] p-3 text-sm font-semibold text-darkText dark:text-white hover:bg-primary hover:text-darkText transition-colors"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail size={15} className="shrink-0" />
                    <span className="truncate">{businessInfo.email}</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0" />
                </a>
                <div className="rounded-xl border border-borderClr dark:border-slate-800 p-3 text-xs space-y-1">
                  {businessInfo.openingHours.map((h) => (
                    <p key={h.day} className="flex justify-between text-darkText dark:text-slate-200">
                      <span className="font-semibold">{h.day}:</span>
                      <span>{h.hours}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="card p-6 flex flex-col justify-between space-y-5">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-gray mb-1">Address</h4>
                <p className="text-sm font-medium text-darkText dark:text-white">{businessInfo.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4 border-t border-borderClr dark:border-slate-800">
              <Clock size={20} className="text-primary shrink-0 mt-0.5" />
              <div className="text-xs space-y-1 text-darkText dark:text-slate-200">
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-gray mb-1">Hours</h4>
                {businessInfo.openingHours.map((h) => (
                  <p key={h.day}>
                    <strong>{h.day}:</strong> {h.hours}
                  </p>
                ))}
              </div>
            </div>
            <a
              href={businessInfo.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark w-full text-xs !py-2.5"
            >
              <Navigation size={14} />
              Open in Google Maps
            </a>
          </div>

          <div className="lg:col-span-2">
            <MapPlaceholder mapEmbedUrl={businessInfo.mapEmbedUrl} address={businessInfo.address} />
          </div>
        </div>
      </Section>
    </>
  );
}
