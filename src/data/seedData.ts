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
    title: 'Welcome to Thulwane Organic Farming',
    summary: 'Join our initiative to connect local farmers with buyers and farming support.',
    content:
      'Thulwane Organic Farming supports emerging and established farmers across Gauteng and surrounding provinces. Use this platform to complete your farmer profile and learn about available training and farming support.',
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
      'Thulwane Organic Farming supports sustainable farming methods. Complete your farmer profile to help administrators assess your farming needs.',
    date: '2026-07-15',
    category: 'Grant & Funding',
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-101',
    question: 'What is Thulwane Organic Farming?',
    answer:
      'Thulwane Organic Farming is a programme that supports emerging and established farmers and helps them connect with produce buyers and farming resources.',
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
  {
    id: 'faq-106',
    question: 'How do I correct my information or request its removal?',
    answer:
      'To correct information, sign in, choose Update Profile on your dashboard, edit the relevant sections, and select Save & Continue to save each section. To request removal of your account and information, email a coordinator using the contact details below and ask them to remove your account, farmer record, and uploaded photos. Never email your password or ID documents. An administrator will verify and handle the request.',
    category: 'Data Privacy & Security',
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
