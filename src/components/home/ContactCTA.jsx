import { Link } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function ContactCTA() {
  const { businessInfo } = useData();

  return (
    <section className="section-py bg-brand-gradient relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'repeating-linear-gradient(115deg, transparent 0 18px, rgba(255,255,255,0.6) 18px 20px)',
        }}
        aria-hidden="true"
      />
      <div className="container-app relative text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-2xl mx-auto">
          Ready for a comfortable, on-time ride?
        </h2>
        <p className="mt-3 text-white/85 max-w-xl mx-auto">
          Call us, message on WhatsApp, or fill our quick form — we'll confirm your booking in minutes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/contact" className="btn-accent">
            <MessageCircle size={18} />
            Book Now
          </Link>
          <a href={`tel:${businessInfo.phone.replace(/\s/g, '')}`} className="btn-outline">
            <Phone size={18} />
            Call {businessInfo.phoneDisplay}
          </a>
          <a href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`} className="btn-outline">
            <Phone size={18} />
            Call {businessInfo.phoneSecondaryDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
