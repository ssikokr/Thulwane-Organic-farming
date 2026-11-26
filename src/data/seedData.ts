import type { Announcement, CoordinatorContact, FAQItem } from '../types';

export const COMMON_PRODUCE_OPTIONS = [
  'Spinach',
  'Baby Spinach',
  'Tomatoes',
  'Cherry Tomatoes',
  'Cabbage',
  'Onions',
  'Green Peppers',
  'Chilli Peppers',
  'Carrots',
  'Beetroot',
  'Potatoes',
  'Sweet Potatoes',
  'Butternut',
  'Broiler Chickens',
  'Free Range Eggs',
  'Pork & Livestock',
  'Coriander & Herbs',
  'Lettuce',
  'Avocados',
  'Maize & Grains',
  'Mustard Beans',
  'Cowpeas',
  'Beans',
  'Peas',
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-001',
    title: 'Welcome to the Soweto Market Supplier Development Programme 2026',
    summary: 'Join our initiative to connect local farmers directly with commercial buyers at Soweto Market.',
    content:
      'The Soweto Market Supplier Development Programme is dedicated to empowering emerging and established farmers across Gauteng and surrounding provinces. By completing your farmer profile on this platform, registered farmers gain priority access to training workshops, cold chain grants, and direct stall allocation opportunities.',
    date: '2026-08-01',
    category: 'General',
    isPinned: true,
  },
  {
    id: 'ann-002',
    title: 'Free Workshop: Post-Harvest Handling & Cold Chain Basics',
    summary: 'Learn how to keep your spinach, tomatoes, and herbs fresh for longer before market delivery.',
    content:
      'We are hosting a practical 1-day workshop at the Soweto Agriculture Community Hall on Saturday, 15 August 2026. Topics include hygienic harvesting, shaded crate packing, and simple low-cost evaporative cooling methods for smallholders.',
    date: '2026-07-28',
    category: 'Workshop',
  },
  {
    id: 'ann-003',
    title: 'Green Energy Micro-Grants Application Window',
    summary: 'Registered vegetable and fruit farmers can now apply for 50% subsidized solar pump kits.',
    content:
      'To support sustainable farming methods, the Soweto Market Programme is partnering with green energy suppliers to subsidize solar borehole pumps. Complete your Registration Completion to 100% to qualify for assessment.',
    date: '2026-07-15',
    category: 'Grant & Funding',
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-101',
    question: 'What is the Soweto Market Supplier Development Programme?',
    answer:
      'It is a developmental programme aimed at identifying, supporting, and registering emerging and established farmers so they can supply fresh produce directly to buyers at Soweto Market and commercial retailers.',
    category: 'General',
  },
  {
    id: 'faq-102',
    question: 'Does registering here guarantee immediate approval or a market stall?',
    answer:
      'No. At this stage, the application is designed to collect accurate farmer information for future processing by programme administrators. Once evaluation begins, administrators will contact you.',
    category: 'Registration',
  },
  {
    id: 'faq-103',
    question: 'What if I do not have a formal business registration or tax certificate yet?',
    answer:
      'You can still register. Enter your personal name or farm name and list your farming experience. Certifications and formal ID numbers are optional.',
    category: 'Registration',
  },
  {
    id: 'faq-104',
    question: 'How is my personal and farm information protected?',
    answer:
      'Signed-in farmers can access only their own record and photos. Programme administrators who own the Supabase project can access registration details, so enter only information requested by the programme.',
    category: 'Data Privacy & Security',
  },
  {
    id: 'faq-105',
    question: 'Can I use this app on my mobile phone when I have poor signal on the farm?',
    answer:
      'The site works on mobile phones, but an internet connection is required to sign in, save your registration, and upload photos. It does not currently save forms offline.',
    category: 'General',
  },
];

export const INITIAL_COORDINATORS: CoordinatorContact[] = [
  {
    id: 'coord-1',
    name: 'Thabo Msimang',
    role: 'Lead Farmer Development Coordinator',
    phone: '011 987 4420',
    whatsapp: '082 441 9901',
    email: 'thabo.msimang@sowetomarket.org.za',
    region: 'Soweto & Greater Johannesburg',
  },
  {
    id: 'coord-2',
    name: 'Naledi Khumalo',
    role: 'Agricultural Extension Officer',
    phone: '011 987 4425',
    whatsapp: '076 532 8810',
    email: 'naledi.khumalo@sowetomarket.org.za',
    region: 'West Rand & Sedibeng District',
  },
];

export const SOUTH_AFRICAN_PROVINCES = [
  'Gauteng',
  'Limpopo',
  'North West',
  'Mpumalanga',
  'Free State',
  'KwaZulu-Natal',
  'Eastern Cape',
  'Western Cape',
  'Northern Cape',
];
