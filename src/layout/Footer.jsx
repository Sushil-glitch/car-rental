import { Car, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { useData } from '../context/DataContext';

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#fleet', label: 'Fleet' },
  { href: '#fares', label: 'Fares' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

const serviceLinks = [
  { href: '#services', label: 'Airport Taxi' },
  { href: '#services', label: 'Local Hourly Taxi' },
  { href: '#services', label: 'Outstation Cabs' },
  { href: '#corporate', label: 'Corporate Travel' },
];

const socialIcons = [
  { key: 'facebook', Icon: FaFacebookF },
  { key: 'instagram', Icon: FaInstagram },
  { key: 'twitter', Icon: FaTwitter },
  { key: 'youtube', Icon: FaYoutube },
];

export default function Footer() {
  const { businessInfo } = useData();

  return (
    <footer className="bg-footerBg text-slate-300">
      <div className="checker-strip" aria-hidden="true" />
      <div className="container-app py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-darkText">
              <Car size={20} />
            </span>
            <span className="text-white font-heading font-bold leading-tight">
              {businessInfo.companyName}
              <span className="block text-[10px] font-medium uppercase tracking-widest text-slate-400">
                {businessInfo.city} · Since {businessInfo.foundedYear}
              </span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{businessInfo.tagline}</p>
          <div className="flex items-center gap-2.5 mt-5">
            {socialIcons.map(({ key, Icon }) => (
              <a
                key={key}
                href={businessInfo.social[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={key}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:text-darkText transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-primary transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {serviceLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-primary transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="shrink-0 mt-0.5 text-primary" />
              <span>{businessInfo.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="shrink-0 mt-0.5 text-primary" />
              <div className="flex flex-col gap-0.5">
                <a href={`tel:${businessInfo.phone.replace(/\s/g, '')}`} className="hover:text-primary">
                  {businessInfo.phone}
                </a>
                <a href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`} className="hover:text-primary">
                  {businessInfo.phoneSecondary}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-primary" />
              <a href={`mailto:${businessInfo.email}`} className="hover:text-primary break-all">
                {businessInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={16} className="shrink-0 mt-0.5 text-primary" />
              <div className="text-xs space-y-0.5">
                {businessInfo.openingHours.map((h) => (
                  <p key={h.day}>
                    {h.day}: {h.hours}
                  </p>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {businessInfo.companyName}. All rights reserved.
          </p>
          <p>Serving {businessInfo.city} &amp; South India since {businessInfo.foundedYear}.</p>
        </div>
      </div>
    </footer>
  );
}
