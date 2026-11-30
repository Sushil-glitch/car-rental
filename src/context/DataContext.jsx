import { createContext, useCallback, useContext, useMemo } from 'react';

import vehiclesSeed from '../data/vehicles';
import pricingSeed, { extendedPricing as extendedPricingSeed } from '../data/pricing';
import gallerySeed from '../data/gallery';
import testimonialsSeed from '../data/testimonials';
import faqsSeed from '../data/faqs';
import businessInfoSeed from '../data/businessInfo';

const DataContext = createContext(null);

/**
 * Serves the site's content from the static seed data in src/data.
 * Collections are exposed as { items } to match what the public pages expect.
 */
export function DataProvider({ children }) {
  const vehicles = useMemo(() => ({ items: vehiclesSeed }), []);
  const gallery = useMemo(() => ({ items: gallerySeed }), []);
  const testimonials = useMemo(() => ({ items: testimonialsSeed }), []);
  const faqs = useMemo(() => ({ items: faqsSeed }), []);

  // Booking/contact form submissions aren't sent anywhere — there's no backend.
  // This just logs the enquiry locally so the UI can show a success message.
  const addBooking = useCallback((payload) => {
    const record = { id: `bk-${Date.now()}`, createdAt: new Date().toISOString(), ...payload };
    console.info('New booking enquiry (not persisted, no backend configured):', record);
    return record;
  }, []);

  const value = useMemo(
    () => ({
      vehicles,
      gallery,
      testimonials,
      faqs,
      addBooking,
      pricingCards: pricingSeed,
      pricingTable: extendedPricingSeed,
      businessInfo: businessInfoSeed,
    }),
    [vehicles, gallery, testimonials, faqs, addBooking]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within a DataProvider');
  return ctx;
}
