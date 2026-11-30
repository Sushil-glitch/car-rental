import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import PageHero from '../components/ui/PageHero';
import FadeIn from '../components/common/FadeIn';
import MapPlaceholder from '../components/contact/MapPlaceholder';
import { useData } from '../context/DataContext';

export default function Contact() {
  const { businessInfo } = useData();
  const waMessage = encodeURIComponent(`Hi ${businessInfo.companyName}! I'd like to enquire about a car rental booking.`);

  return (
    <>
      <PageHero
        title="Contact & Direct Booking"
        subtitle="Call or WhatsApp us directly for instant quotes, driver details, and fast confirmations"
        crumbs={['Contact']}
      />

      <section className="section-py">
        <div className="container-app space-y-12">
          {/* Top Quick Contact Banner */}
          <FadeIn>
            <div className="card p-5 sm:p-8 lg:p-10 bg-brand-gradient text-white relative overflow-hidden shadow-lift">
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(115deg, transparent 0 18px, rgba(255,255,255,0.6) 18px 20px)',
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white mb-3">
                  <CheckCircle2 size={14} /> Instant Phone &amp; WhatsApp Booking
                </span>
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 sm:mb-3">
                  Need a car urgently or planning a trip?
                </h2>
                <p className="text-white/90 text-xs sm:text-base leading-relaxed mb-5 sm:mb-6">
                  Speak directly with our team right away. Get immediate confirmation with driver and fare details over a call or WhatsApp.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                  <a
                    href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                    className="btn-accent !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md"
                  >
                    <Phone size={16} />
                    Call {businessInfo.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${businessInfo.whatsapp}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !bg-[#25D366] hover:!bg-[#1ebe5a] text-white !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md"
                  >
                    <FaWhatsapp size={18} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Channels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Phone Helpline Card */}
            <FadeIn delay={0.05}>
              <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-primary">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Phone size={22} />
                    </span>
                    <div>
                      <h3 className="font-bold text-lg text-darkText dark:text-white">Phone Helpline</h3>
                      <p className="text-xs body-muted">24×7 Instant Call Support</p>
                    </div>
                  </div>
                  <p className="text-sm body-muted mb-6 leading-relaxed">
                    Call our main desk anytime for immediate vehicle availability, outstation package fares, and driver assignment.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <a
                    href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/80 p-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-primary hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <Phone size={15} className="text-primary group-hover:text-white" />
                      <span>{businessInfo.phone}</span>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-400 group-hover:text-white" />
                  </a>
                  <a
                    href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`}
                    className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/80 p-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-primary hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <Phone size={15} className="text-primary group-hover:text-white" />
                      <span>{businessInfo.phoneSecondary}</span>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-400 group-hover:text-white" />
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* WhatsApp Support Card */}
            <FadeIn delay={0.1}>
              <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-[#25D366]">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366]/10 text-[#25D366]">
                      <FaWhatsapp size={24} />
                    </span>
                    <div>
                      <h3 className="font-bold text-lg text-darkText dark:text-white">WhatsApp Chat</h3>
                      <p className="text-xs body-muted">Quick Messaging &amp; Photos</p>
                    </div>
                  </div>
                  <p className="text-sm body-muted mb-6 leading-relaxed">
                    Message us to get real vehicle photos, estimated fare quotes, airport pickup passes, and itinerary suggestions.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <a
                    href={`https://wa.me/${businessInfo.whatsapp}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#25D366]/10 p-3 text-sm font-semibold text-[#1ebe5a] dark:text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <MessageCircle size={16} />
                      <span>{businessInfo.phone}</span>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={`https://wa.me/${businessInfo.whatsappSecondary}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#25D366]/10 p-3 text-sm font-semibold text-[#1ebe5a] dark:text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <MessageCircle size={16} />
                      <span>{businessInfo.phoneSecondary}</span>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Email & Office Card */}
            <FadeIn delay={0.15}>
              <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-slate-800 dark:border-t-slate-600">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Mail size={22} />
                    </span>
                    <div>
                      <h3 className="font-bold text-lg text-darkText dark:text-white">Email &amp; Queries</h3>
                      <p className="text-xs body-muted">For Corporate &amp; Formal Requests</p>
                    </div>
                  </div>
                  <p className="text-sm body-muted mb-6 leading-relaxed">
                    Send corporate contracts, tour itineraries, or feedback directly to our official inbox.
                  </p>
                </div>
                <div className="space-y-3">
                  <a
                    href={`mailto:${businessInfo.email}`}
                    className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/80 p-3 text-sm font-semibold text-primary hover:underline transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <Mail size={15} />
                      <span className="break-all">{businessInfo.email}</span>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                  <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs body-muted">
                    <span className="font-semibold text-darkText dark:text-white block mb-0.5">Response Time:</span>
                    Replies within 1–2 hours during working hours.
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Location & Map Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <FadeIn className="lg:col-span-1">
              <div className="card p-6 space-y-6">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Office Location</h4>
                    <p className="text-sm font-medium text-darkText dark:text-white leading-relaxed">
                      {businessInfo.address}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock size={20} />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Operating Hours</h4>
                    {businessInfo.openingHours.map((h) => (
                      <p key={h.day} className="text-xs text-darkText dark:text-slate-300">
                        <span className="font-semibold">{h.day}:</span> {h.hours}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                  <a
                    href={businessInfo.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline w-full text-xs py-2.5 flex items-center justify-center gap-2"
                  >
                    <Navigation size={14} />
                    Get Google Maps Directions
                  </a>
                </div>
              </div>
            </FadeIn>

            <FadeIn className="lg:col-span-2" delay={0.1}>
              <MapPlaceholder mapEmbedUrl={businessInfo.mapEmbedUrl} address={businessInfo.address} />
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
