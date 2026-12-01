import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import FleetSection from '../components/home/FleetSection';
import FaresSection from '../components/home/FaresSection';
import HowItWorks from '../components/home/HowItWorks';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CorporateCTABanner from '../components/gallery/CorporateCTABanner';
import AboutSection from '../components/home/AboutSection';
import CustomerReviews from '../components/home/CustomerReviews';
import FAQPreview from '../components/home/FAQPreview';
import ContactSection from '../components/home/ContactSection';
import { scrollToSection } from '../layout/Navbar';

export default function Home() {
  const [selectedCab, setSelectedCab] = useState('');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => scrollToSection(id), 80);
    return () => clearTimeout(timer);
  }, [hash]);

  const handleBookCab = (cabName) => {
    setSelectedCab(cabName);
    scrollToSection('book-form');
  };

  return (
    <>
      <Hero selectedCab={selectedCab} />
      <Services />
      <FleetSection onBookCab={handleBookCab} />
      <FaresSection />
      <HowItWorks />
      <WhyChooseUs />
      <CorporateCTABanner />
      <AboutSection />
      <CustomerReviews />
      <FAQPreview />
      <ContactSection />
    </>
  );
}
