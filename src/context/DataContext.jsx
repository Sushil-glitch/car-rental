import { createContext, useCallback, useContext, useMemo } from 'react';

import vehiclesSeed from '../data/vehicles';
import fareRowsSeed from '../data/pricing';
import testimonialsSeed from '../data/testimonials';
import faqsSeed from '../data/faqs';
import businessInfoSeed from '../data/businessInfo';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const vehicles = useMemo(() => ({ items: vehiclesSeed }), []);
  const testimonials = useMemo(() => ({ items: testimonialsSeed }), []);
  const faqs = useMemo(() => ({ items: faqsSeed }), []);

  const addBooking = useCallback((payload) => {
    return { id: `bk-${Date.now()}`, createdAt: new Date().toISOString(), ...payload };
  }, []);

  const value = useMemo(
    () => ({
      vehicles,
      testimonials,
      faqs,
      addBooking,
      fareRows: fareRowsSeed,
      businessInfo: businessInfoSeed,
    }),
    [vehicles, testimonials, faqs, addBooking]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within a DataProvider');
  return ctx;
}
