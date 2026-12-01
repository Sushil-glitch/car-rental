const pricing = [
  {
    id: 'price-airport',
    title: 'Airport Taxi',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
    priceLabel: '₹11 – ₹25 / km',
    description: 'On-time pickups and drops for every terminal, with free waiting time.',
    features: ['Flight tracking', 'Meet & greet', '60 min free waiting', 'Toll & parking extra'],
    popular: false,
  },
  {
    id: 'price-local',
    title: 'Local Cab Package',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop',
    priceLabel: '₹11 – ₹25 / km',
    description: 'Hourly and full-day city taxi packages for meetings, shopping, or sightseeing.',
    features: ['8 hrs / 80 km package', 'Verified drivers', 'Multiple cab types', 'Extra km/hr billed as used'],
    popular: true,
  },
  {
    id: 'price-wedding',
    title: 'Wedding / Event Cabs',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    priceLabel: '₹1,800 – ₹5,000 / day',
    description: 'Decorated cars and dependable convoys for weddings and events.',
    features: ['Decoration on request', 'Uniformed chauffeur', 'Convoy coordination', 'Flexible day packages'],
    popular: false,
  },
];

export const extendedPricing = [
  { id: 'row-airport', category: 'Airport', description: 'One-way & round trip transfers', price: '₹11 – ₹15 / km' },
  { id: 'row-local', category: 'Local', description: '8hr/80km & 12hr/120km packages', price: '₹11 – ₹18 / km' },
  { id: 'row-outstation', category: 'Outstation', description: 'Multi-day round trips, driver bata extra', price: '₹13 – ₹20 / km' },
  { id: 'row-wedding', category: 'Wedding', description: 'Full-day decorated car packages', price: '₹1,800 – ₹5,000 / day' },
  { id: 'row-corporate', category: 'Corporate', description: 'Monthly & long-term contracts', price: 'Custom quote' },
  { id: 'row-hourly', category: 'Hourly', description: 'Minimum 2 hour city booking', price: '₹300 / hr' },
];

export default pricing;
