import { Link } from 'react-router-dom';
import { Car, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { useData } from '../context/DataContext';

const quickLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Car Showcase & Gallery' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/faq', label: 'FAQs' },
];

const serviceLinks = [
  { to: '/pricing', label: 'Airport Transfer' },
  { to: '/pricing', label: 'Local Rental' },
  { to: '/gallery', label: 'Corporate Services' },
  { to: '/gallery', label: 'Daily/Monthly Rentals' },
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
      <div className="container-app py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white">
              <Car size={20} />
            </span>
            <span className="text-white font-bold leading-tight">
              MetroDrive
              <span className="block text-[10px] font-medium uppercase tracking-widest text-slate-400">
                Car Rental Service
              </span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{businessInfo.tagline}</p>
          <div className="flex items-center gap-3 mt-5">
            {socialIcons.map(({ key, Icon }) => (
              <a
                key={key}
                href={businessInfo.social[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={key}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-secondary hover:text-white transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="hover:text-secondary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2.5 text-sm">
            {serviceLinks.map((l, i) => (
              <li key={`${l.label}-${i}`}>
                <Link to={l.to} className="hover:text-secondary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="shrink-0 mt-0.5 text-secondary" />
              <span>{businessInfo.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="shrink-0 mt-0.5 text-secondary" />
              <div className="flex flex-col gap-0.5">
                <a href={`tel:${businessInfo.phone.replace(/\s/g, '')}`} className="hover:text-secondary">
                  {businessInfo.phone}
                </a>
                <a href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`} className="hover:text-secondary">
                  {businessInfo.phoneSecondary}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-secondary" />
              <a href={`mailto:${businessInfo.email}`} className="hover:text-secondary break-all">
                {businessInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={16} className="shrink-0 mt-0.5 text-secondary" />
              <span>{businessInfo.openingHours[0].hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {businessInfo.companyName}. All rights reserved.
          </p>
          <p>Designed &amp; built for a smoother journey.</p>
        </div>
      </div>
    </footer>
  );
}
