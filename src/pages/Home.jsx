import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import PricingHighlights from '../components/home/PricingHighlights';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CustomerReviews from '../components/home/CustomerReviews';
import FAQPreview from '../components/home/FAQPreview';
import ContactCTA from '../components/home/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <PricingHighlights />
      <WhyChooseUs />
      <CustomerReviews />
      <FAQPreview />
      <ContactCTA />
    </>
  );
}
