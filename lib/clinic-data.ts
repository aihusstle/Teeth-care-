export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TrustStatItem {
  id: 'experience' | 'patients' | 'rating';
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  lines: string[];
  icon: 'general' | 'orthodontics' | 'whitening' | 'implants' | 'cosmetic' | 'pediatric';
  summary: string;
  duration: string;
  highlights: string[];
}

export interface SpecialistItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  slotLabel: string;
}

export interface ResultCaseItem {
  id: string;
  title: string;
  treatment: string;
  duration: string;
  beforeNote: string;
  afterNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  treatment: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Specialists', href: '#specialists' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_STATS: TrustStatItem[] = [
  { id: 'experience', value: '10+', label: 'Years Experience' },
  { id: 'patients', value: '25K+', label: 'Happy Patients' },
  { id: 'rating', value: '4.9/5', label: 'Rating' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    lines: ['General', 'Dentistry'],
    icon: 'general',
    summary:
      'Preventive checkups, digital X-rays, professional scaling, and gentle restorative care designed to protect long-term oral health.',
    duration: '30 – 45 minutes',
    highlights: [
      'Comprehensive oral exams & digital diagnostics',
      'Gentle ultrasonic cleaning & gum care',
      'Tooth-colored composite fillings',
    ],
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics (Braces)',
    lines: ['Orthodontics', '(Braces)'],
    icon: 'orthodontics',
    summary:
      'Precision alignment with modern ceramic braces, self-ligating metal systems, and transparent clear aligners tailored to every bite.',
    duration: '12 – 18 months plan',
    highlights: [
      '3D digital arch scanning with zero putty molds',
      'Discreet clear aligner & ceramic options',
      'Structured progress reviews every 6 weeks',
    ],
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    lines: ['Teeth', 'Whitening'],
    icon: 'whitening',
    summary:
      'Clinical in-office brightening formulated to lift deep stains safely while safeguarding enamel integrity and minimizing sensitivity.',
    duration: '60 minutes in-clinic',
    highlights: [
      'Up to 6 shades brighter in one visit',
      'Desensitizing enamel protection gel',
      'Custom take-home maintenance trays',
    ],
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    lines: ['Dental', 'Implants'],
    icon: 'implants',
    summary:
      'Biocompatible titanium and zirconia implants crafted to restore natural chewing strength, jawbone support, and seamless aesthetics.',
    duration: '3 – 6 months healing',
    highlights: [
      '3D CBCT guided surgical placement',
      'Natural porcelain crown matching',
      'Long-term structural durability',
    ],
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    lines: ['Cosmetic', 'Dentistry'],
    icon: 'cosmetic',
    summary:
      'Bespoke porcelain veneers, edge bonding, and digital smile design harmonizing tooth proportion with your natural facial features.',
    duration: '2 – 3 appointments',
    highlights: [
      'Digital preview before any preparation',
      'Ultra-thin hand-layered ceramic veneers',
      'Subtle enamel contouring & bonding',
    ],
  },
];

export const MOBILE_SERVICES: ServiceItem[] = [
  ...SERVICES,
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    lines: ['Pediatric', 'Dentistry'],
    icon: 'pediatric',
    summary:
      'Gentle, reassuring preventive and restorative dental visits designed specifically to build confident lifelong oral habits for children.',
    duration: '30 minutes visit',
    highlights: [
      'Friendly first checkups & growth monitoring',
      'Fluoride protection & fissure sealants',
      'Parent guidance on daily brushing routines',
    ],
  },
];

export const SPECIALISTS: SpecialistItem[] = [
  {
    id: 'layla-hassan',
    name: 'Dr. Layla Hassan',
    role: 'Cosmetic Dentist',
    experience: '12 Years Practice',
    slotLabel: 'Portrait Slot 01',
  },
  {
    id: 'ahmed-maher',
    name: 'Dr. Ahmed Maher',
    role: 'Orthodontist',
    experience: '14 Years Practice',
    slotLabel: 'Portrait Slot 02',
  },
  {
    id: 'sara-nabil',
    name: 'Dr. Sara Nabil',
    role: 'General Dentist',
    experience: '9 Years Practice',
    slotLabel: 'Portrait Slot 03',
  },
  {
    id: 'karim-tarek',
    name: 'Dr. Karim Tarek',
    role: 'Implant Specialist',
    experience: '15 Years Practice',
    slotLabel: 'Portrait Slot 04',
  },
];

export const RESULT_CASES: ResultCaseItem[] = [
  {
    id: 'case-1',
    title: 'Full Smile Brightening & Veneers',
    treatment: 'Porcelain Veneers + Whitening',
    duration: '2 Visits · 10 Days',
    beforeNote: 'Discoloration & uneven incisal edges',
    afterNote: 'Balanced symmetry & natural luminous shade',
  },
  {
    id: 'case-2',
    title: 'Clear Aligner Arch Correction',
    treatment: 'Digital Clear Aligners',
    duration: '14 Months',
    beforeNote: 'Mild anterior crowding & midline shift',
    afterNote: 'Aligned dental arch & harmonious bite',
  },
  {
    id: 'case-3',
    title: 'Single-Tooth Ceramic Restoration',
    treatment: 'Guided Dental Implant',
    duration: '16 Weeks',
    beforeNote: 'Missing premolar with spacing',
    afterNote: 'Seamless zirconia crown matching neighbors',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sarah-m',
    quote:
      '"Professional care and a truly caring team. I couldn\'t be happier with my new smile!"',
    author: 'Sarah M.',
    treatment: 'Porcelain Veneers & Whitening',
    rating: 5,
  },
  {
    id: 'omar-k',
    quote:
      '"Every appointment started right on time and the specialists explained each step clearly without rushing."',
    author: 'Omar K.',
    treatment: 'Dental Implants',
    rating: 5,
  },
  {
    id: 'nadia-r',
    quote:
      '"From the first digital scan to my final aligner tray, the whole experience felt calm, transparent, and effortless."',
    author: 'Nadia R.',
    treatment: 'Orthodontics (Clear Aligners)',
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'implant-time',
    question: 'How long does a dental implant take?',
    answer:
      'Most dental implant treatments take between 3 and 6 months from placement to the final crown, allowing the titanium post to bond securely with the jawbone for lasting strength.',
  },
  {
    id: 'whitening-safe',
    question: 'Is teeth whitening safe?',
    answer:
      'Yes. In-clinic whitening uses dentist-supervised formulas alongside protective gum barriers and enamel desensitizing agents to brighten teeth safely without structural harm.',
  },
  {
    id: 'accept-insurance',
    question: 'Do you accept insurance?',
    answer:
      'We work with most major regional and international dental insurance providers and prepare itemized reimbursement documentation for direct claims when needed.',
  },
];

export const CONTACT_INFO = {
  address: '123 Wellness Street, Dubai, UAE',
  phone: '+213 674 361 675',
  email: 'hello@smileaura.ae',
  hours: 'Mon – Sat · 9:00 AM – 8:00 PM',
};
