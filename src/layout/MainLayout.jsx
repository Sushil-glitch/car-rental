import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import BackToTop from './BackToTop';
import { useData } from '../context/DataContext';

export default function MainLayout() {
  const { businessInfo } = useData();
  const waText = encodeURIComponent(`Hi ${businessInfo.companyName}, I would like to book a cab in Bengaluru.`);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />

      {/* Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#111214]/95 backdrop-blur-md border-t border-borderClr dark:border-slate-800 px-3 py-2.5 shadow-lift">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}
            className="btn-dark !py-2.5 !px-3 text-xs justify-center"
          >
            <Phone size={15} />
            Call
          </a>
          <a
            href={`https://wa.me/${businessInfo.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !py-2.5 !px-3 text-xs justify-center"
          >
            <FaWhatsapp size={16} />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
