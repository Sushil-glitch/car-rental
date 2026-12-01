const u = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${width}`;

export const siteImages = {
  hero: {
    id: 'photo-1630717285906-29364ffacea0',
    src: u('photo-1630717285906-29364ffacea0', 1600),
    srcSet: `${u('photo-1630717285906-29364ffacea0', 640)} 640w, ${u('photo-1630717285906-29364ffacea0', 1200)} 1200w, ${u('photo-1630717285906-29364ffacea0', 1800)} 1800w`,
    alt: 'Yellow taxi cab waiting on a city street in daylight',
  },
  airport: {
    src: u('photo-1628947733273-cdae71c9bfd3', 900),
    srcSet: `${u('photo-1628947733273-cdae71c9bfd3', 480)} 480w, ${u('photo-1628947733273-cdae71c9bfd3', 900)} 900w`,
    alt: 'Taxi cabs lined up for airport and city pickups',
  },
  local: {
    src: u('photo-1572013343866-dfdb9b416810', 900),
    srcSet: `${u('photo-1572013343866-dfdb9b416810', 480)} 480w, ${u('photo-1572013343866-dfdb9b416810', 900)} 900w`,
    alt: 'Local city cab waiting at the curb',
  },
  outstation: {
    src: u('photo-1482029255085-35a4a48b7084', 900),
    srcSet: `${u('photo-1482029255085-35a4a48b7084', 480)} 480w, ${u('photo-1482029255085-35a4a48b7084', 900)} 900w`,
    alt: 'Taxi driver navigating an elevated highway with GPS',
  },
  corporate: {
    src: u('photo-1767022705480-1266a3865c03', 900),
    srcSet: `${u('photo-1767022705480-1266a3865c03', 480)} 480w, ${u('photo-1767022705480-1266a3865c03', 900)} 900w`,
    alt: 'Verified taxi driver behind the wheel on a city route',
  },
  howItWorks: {
    src: u('photo-1600320254374-ce2d293c324e', 900),
    srcSet: `${u('photo-1600320254374-ce2d293c324e', 480)} 480w, ${u('photo-1600320254374-ce2d293c324e', 900)} 900w`,
    alt: 'Driver following live route navigation on the highway',
  },
  about: {
    src: u('photo-1556122071-e404eaedb77f', 900),
    srcSet: `${u('photo-1556122071-e404eaedb77f', 480)} 480w, ${u('photo-1556122071-e404eaedb77f', 900)} 900w`,
    alt: 'Illuminated yellow taxi roof sign at dusk',
  },
  nightAirport: {
    src: u('photo-1613638377394-281765460baa', 1200),
    srcSet: `${u('photo-1613638377394-281765460baa', 640)} 640w, ${u('photo-1613638377394-281765460baa', 1200)} 1200w`,
    alt: 'Yellow taxi roof light glowing at night for 24x7 airport pickups',
  },
  finalCta: {
    src: u('photo-1490650404312-a2175773bbf5', 1400),
    srcSet: `${u('photo-1490650404312-a2175773bbf5', 640)} 640w, ${u('photo-1490650404312-a2175773bbf5', 1400)} 1400w`,
    alt: 'Taxis ready for evening pickups on a lit city street',
  },
  spare: {
    src: u('photo-1499353965760-b85389474bef', 1000),
    srcSet: `${u('photo-1499353965760-b85389474bef', 480)} 480w, ${u('photo-1499353965760-b85389474bef', 1000)} 1000w`,
    alt: 'Yellow sedan taxi driving smoothly on a city road',
  },
};

export const services = [
  {
    id: 'srv-airport',
    title: 'Airport Taxi',
    icon: 'Plane',
    description: 'On-time pickups and drops at Kempegowda Airport with flight tracking.',
  },
  {
    id: 'srv-local',
    title: 'Local Hourly Taxi',
    icon: 'MapPin',
    description: 'Flexible 8 hr/80 km and 12 hr/120 km cab packages for Bengaluru rides.',
  },
  {
    id: 'srv-outstation',
    title: 'Outstation Cabs',
    icon: 'Route',
    description: 'Comfortable multi-day round trips across South India with route-savvy drivers.',
  },
  {
    id: 'srv-corporate',
    title: 'Corporate Travel',
    icon: 'Briefcase',
    description: 'Punctual employee transport and client pickups with consolidated monthly billing.',
  },
  {
    id: 'srv-wedding',
    title: 'Wedding Cars',
    icon: 'Heart',
    description: 'Decorated cabs and coordinated guest vehicles for weddings and family events.',
  },
  {
    id: 'srv-tempo',
    title: 'Tempo Traveller',
    icon: 'Bus',
    description: 'Spacious 12 to 17-seater vans for group tours, retreats and pilgrimages.',
  },
  {
    id: 'srv-premium',
    title: 'Premium Cabs',
    icon: 'Gem',
    description: 'Innova Crysta and executive cabs with experienced chauffeurs for VIP travel.',
  },
];

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Send trip details',
    description: 'Pick your cab type, pickup point, date and time, then send it on WhatsApp.',
  },
  {
    step: '02',
    title: 'We confirm cab and driver',
    description: 'Our Bengaluru dispatch shares your fare quote, cab number and driver contact.',
  },
  {
    step: '03',
    title: 'Ride and pay',
    description: 'Your verified driver arrives on time and you pay transparently after the trip.',
  },
];

export const whyChooseUs = [
  {
    id: 'w1',
    icon: 'ShieldCheck',
    title: 'Verified drivers',
    description: 'Background-checked, uniformed chauffeurs familiar with Bengaluru and highway routes.',
  },
  {
    id: 'w2',
    icon: 'Wallet',
    title: 'Clear fares',
    description: 'Honest per-km and package pricing with tolls, parking and permits billed at actuals.',
  },
  {
    id: 'w3',
    icon: 'Clock',
    title: 'Airport pickups 24×7',
    description: 'Round-the-clock airport taxi dispatch, even for late-night and early-morning flights.',
  },
  {
    id: 'w4',
    icon: 'Car',
    title: 'Serviced and sanitised cabs',
    description: 'Regularly maintained sedans, SUVs and vans cleaned before every pickup.',
  },
];
