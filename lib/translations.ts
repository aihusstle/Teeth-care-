import type { ServiceItem } from './clinic-data';

export type Lang = 'en' | 'ar';

export interface PricingPlan {
  id: string;
  serviceTitle: string;
  price: string;
  unit: string;
  summary: string;
  duration: string;
  badge?: string;
  slotLabel: string;
  features: string[];
  warranty: string;
}

export interface SpecialistProfile {
  id: string;
  name: string;
  role: string;
  slotLabel: string;
  experience: string;
  languages: string;
  credentials: string;
  bio: string;
  availability: string;
}

export interface SiteContent {
  brandName: string;
  brandSub: string;
  switchLabel: string;
  headerNav: {
    label: string;
    section: 'services' | 'results' | 'pricing' | 'gallery' | 'contact';
  }[];
  footerNav: {
    label: string;
    section:
      | 'services'
      | 'about'
      | 'specialists'
      | 'results'
      | 'pricing'
      | 'gallery'
      | 'faq'
      | 'contact';
  }[];
  bookBtn: string;
  bookNowWhatsapp: string;
  watchVideo: string;
  heroBadge: string;
  heroLinesDesktop: [string, string];
  heroLinesMobile: [string, string, string];
  heroSub: string;
  heroSlotLabel: string;
  heroSlotSub: string;
  heroSlotDim: string;
  noImageShort: string;
  stats: { id: 'experience' | 'patients' | 'rating'; value: string; label: string }[];
  servicesKicker: string;
  servicesHeading: string;
  exploreServices: string;
  services: ServiceItem[];
  mobileServices: ServiceItem[];
  aboutKicker: string;
  aboutHeading: [string, string];
  aboutBody: string;
  aboutSlotLabel: string;
  aboutSlotSub: string;
  aboutSlotDim: string;
  learnMore: string;
  specialistsKicker: string;
  specialistsSub: string;
  viewDoctorProfile: string;
  specialists: SpecialistProfile[];
  pricingKicker: string;
  pricingHeading: string;
  pricingSub: string;
  pricingPlans: PricingPlan[];
  pricingIncludedLabel: string;
  resultsKicker: string;
  resultsHeading: string;
  resultsSub: string;
  viewResultsBtn: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFrame: string;
  afterFrame: string;
  testimonialsKicker: string;
  testimonialsSub: string;
  avatarLabel: string;
  testimonials: {
    id: string;
    quote: string;
    author: string;
    treatment: string;
    rating: number;
  }[];
  faqKicker: string;
  faqSub: string;
  faqs: { id: string; question: string; answer: string }[];
  contactKicker: string;
  contactSub: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  mapFrameLabel: string;
  openMapBtn: string;
  ctaHeading: string;
  ctaSub: string;
  copyright: string;
  privacy: string;
  terms: string;
  linktreeLabel: string;
  whatsappLabel: string;
  whatsappMessage: string;
  modal: {
    bookTitle: string;
    videoTitle: string;
    aboutTitle: string;
    resultsTitle: string;
    doctorCredentials: string;
    doctorLanguages: string;
    doctorExperience: string;
    doctorAvailability: string;
    bookWithDoctor: (name: string) => string;
    receivedTitle: string;
    receivedDesc: (name: string, service: string) => string;
    backBtn: string;
    fullName: string;
    phoneNumber: string;
    emailAddress: string;
    preferredDate: string;
    preferredTime: string;
    timeSlots: string[];
    notesLabel: string;
    notesPlaceholder: string;
    optionalLabel: string;
    dentalService: string;
    selectServicePlaceholder: string;
    confirmRequest: string;
    sendWhatsappBooking: string;
    directWhatsappHint: string;
    whatsappSummaryIntro: string;
    formErrorRequired: string;
    formErrorEmail: string;
    typicalDuration: string;
    warrantyLabel: string;
    bookServicePrefix: string;
    videoActive: string;
    videoIdle: string;
    videoSub: string;
    videoDesc: string;
    aboutModalDesc: string;
    aboutFeatures: { title: string; desc: string }[];
    bookConsultation: string;
  };
  galleryKicker: string;
  galleryHeading: string;
  gallerySub: string;
  galleryItems: { id: string; title: string; caption: string }[];
  resultCases: {
    id: string;
    title: string;
    treatment: string;
    duration: string;
    beforeNote: string;
    afterNote: string;
  }[];
}

export const WHATSAPP_NUMBER = '213674361675';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=123+Wellness+Street,+Dubai,+UAE';
export const LINKTREE_URL = 'https://linktr.ee/smileauraclinic';

const EN_SERVICES: ServiceItem[] = [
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

const AR_SERVICES: ServiceItem[] = [
  {
    id: 'general-dentistry',
    title: 'طب الأسنان العام',
    lines: ['طب الأسنان', 'العام'],
    icon: 'general',
    summary:
      'فحوصات وقائية، أشعة رقمية دقيقة، تنظيف احترافي للثة وعلاجات ترميمية لطيفة للحفاظ على صحة الفم على المدى الطويل.',
    duration: '30 – 45 دقيقة',
    highlights: [
      'فحص شامل وتشخيص رقمي حديث',
      'تنظيف لطيف بالموجات فوق الصوتية',
      'حشوات تجميلية مطابقة للون السن',
    ],
  },
  {
    id: 'orthodontics',
    title: 'تقويم الأسنان',
    lines: ['تقويم', 'الأسنان'],
    icon: 'orthodontics',
    summary:
      'تنظيم دقيق للأسنان باستخدام التقويم الخزفي الحديث والتقويم الشفاف المصمم رقمياً ليناسب كل حالة بأعلى راحة.',
    duration: '12 – 18 شهراً',
    highlights: [
      'تصوير ثلاثي الأبعاد بدون قوالب تقليدية',
      'خيارات تقويم شفاف وخزفي مريح',
      'متابعة دورية منتظمة كل 6 أسابيع',
    ],
  },
  {
    id: 'teeth-whitening',
    title: 'تبييض الأسنان',
    lines: ['تبييض', 'الأسنان'],
    icon: 'whitening',
    summary:
      'جلسات تبييض طبية آمنة داخل العيادة لإزالة التصبغات العميقة مع حماية كاملة لمينا الأسنان وتقليل الحساسية.',
    duration: '60 دقيقة داخل العيادة',
    highlights: [
      'تفتيح حتى 6 درجات في زيارة واحدة',
      'جل حماية لتقليل حساسية المينا',
      'قوالب عناية منزلية مخصصة',
    ],
  },
  {
    id: 'dental-implants',
    title: 'زراعة الأسنان',
    lines: ['زراعة', 'الأسنان'],
    icon: 'implants',
    summary:
      'غرسات تيتانيوم وزركونيا حيوية لاستعادة قوة المضغ الطبيعية ودعم عظم الفك بمظهر طبيعي متكامل يدوم طويلاً.',
    duration: '3 – 6 أشهر للالتئام',
    highlights: [
      'تخطيط جراحي رقمي بالأشعة المقطعية',
      'تيجان بورسلين طبيعية مطابقة للون الأسنان',
      'ثبات ومتانة هيكلية عالية',
    ],
  },
  {
    id: 'cosmetic-dentistry',
    title: 'تجميل الأسنان',
    lines: ['تجميل', 'الأسنان'],
    icon: 'cosmetic',
    summary:
      'عدسات فينير خزفية فائقة الرقة وتصميم رقمي للابتسامة يوازن بين تناسق الأسنان وملامح الوجه الطبيعية.',
    duration: '2 – 3 زيارات',
    highlights: [
      'معاينة رقمية للنتيجة قبل البدء',
      'قشور خزفية رقيقة مصنوعة بدقة',
      'تحسين الحواف وتوحيد الشكل واللون',
    ],
  },
];

export const SITE_CONTENT: Record<Lang, SiteContent> = {
  en: {
    brandName: 'SmileAura',
    brandSub: 'Dental Clinic',
    switchLabel: 'العربية',
    headerNav: [
      { label: 'Services', section: 'services' },
      { label: 'Results', section: 'results' },
      { label: 'Pricing', section: 'pricing' },
      { label: 'Gallery', section: 'gallery' },
      { label: 'Contact', section: 'contact' },
    ],
    footerNav: [
      { label: 'Services', section: 'services' },
      { label: 'About', section: 'about' },
      { label: 'Specialists', section: 'specialists' },
      { label: 'Results', section: 'results' },
      { label: 'Pricing', section: 'pricing' },
      { label: 'Gallery', section: 'gallery' },
      { label: 'FAQ', section: 'faq' },
      { label: 'Contact', section: 'contact' },
    ],
    bookBtn: 'Book Appointment',
    bookNowWhatsapp: 'Book Now',
    watchVideo: 'Watch Video',
    heroBadge: 'Premium Dental Care',
    heroLinesDesktop: ['Your Perfect', 'Smile, Our Priority'],
    heroLinesMobile: ['Your Perfect', 'Smile, Our', 'Priority'],
    heroSub:
      'Advanced dental care in a modern clinic, for a healthier and more confident smile.',
    heroSlotLabel: 'Hero Visual Slot',
    heroSlotSub: 'Full-bleed portrait frame (no image)',
    heroSlotDim: 'Column 48% · Full Height',
    noImageShort: 'No Image',
    stats: [
      { id: 'experience', value: '10+', label: 'Years Experience' },
      { id: 'patients', value: '25K+', label: 'Happy Patients' },
      { id: 'rating', value: '4.9/5', label: 'Rating' },
    ],
    servicesKicker: 'Our Services',
    servicesHeading: 'Comprehensive Dental Solutions',
    exploreServices: 'Explore All Services',
    services: EN_SERVICES,
    mobileServices: [
      ...EN_SERVICES,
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
    ],
    aboutKicker: 'About SmileAura',
    aboutHeading: ['Expert Dental Care', 'You Can Trust'],
    aboutBody:
      'At SmileAura, we combine advanced technology with a caring approach to deliver personalized care for every smile.',
    aboutSlotLabel: 'Clinic Interior Slot',
    aboutSlotSub: 'Flush-left dental suite frame (no image)',
    aboutSlotDim: 'Column 53.2% · Ratio 1.62:1',
    learnMore: 'Learn More',
    specialistsKicker: 'Our Specialists',
    specialistsSub: 'A dedicated team of dental experts.',
    viewDoctorProfile: 'View Profile',
    specialists: [
      {
        id: 'layla-hassan',
        name: 'Dr. Layla Hassan',
        role: 'Cosmetic Dentist',
        slotLabel: 'Portrait Slot 01',
        experience: '12 Years Clinical Practice',
        languages: 'English, Arabic',
        credentials: 'DDS, MSc Aesthetic Dentistry',
        bio: 'Specializes in minimally invasive porcelain veneers, digital smile design, and enamel-preserving composite artistry tailored to facial harmony.',
        availability: 'Mon, Tue, Thu · 10:00 AM – 6:00 PM',
      },
      {
        id: 'ahmed-maher',
        name: 'Dr. Ahmed Maher',
        role: 'Orthodontist',
        slotLabel: 'Portrait Slot 02',
        experience: '14 Years Clinical Practice',
        languages: 'English, Arabic',
        credentials: 'BDS, MOrth RCS Edinburgh',
        bio: 'Leads complex bite corrections and discreet clear aligner therapy using 3D digital treatment simulation for adolescents and adults.',
        availability: 'Sun, Tue, Wed · 11:00 AM – 7:00 PM',
      },
      {
        id: 'sara-nabil',
        name: 'Dr. Sara Nabil',
        role: 'General Dentist',
        slotLabel: 'Portrait Slot 03',
        experience: '9 Years Clinical Practice',
        languages: 'English, Arabic, French',
        credentials: 'DDS, Preventive Restorative Fellow',
        bio: 'Focused on gentle preventive checkups, ultrasonic gum therapy, and pain-free restorative care designed for anxious patients and families.',
        availability: 'Mon – Fri · 9:00 AM – 5:00 PM',
      },
      {
        id: 'karim-tarek',
        name: 'Dr. Karim Tarek',
        role: 'Implant Specialist',
        slotLabel: 'Portrait Slot 04',
        experience: '15 Years Clinical Practice',
        languages: 'English, Arabic',
        credentials: 'DDS, PhD Oral Implantology',
        bio: 'Performs computer-guided titanium and zirconia implant placements with high predictability, bone preservation, and seamless ceramic crowns.',
        availability: 'Mon, Wed, Sat · 10:00 AM – 6:00 PM',
      },
    ],
    pricingKicker: 'Treatment Pricing',
    pricingHeading: 'Transparent Dental Plans',
    pricingSub: 'Clear pricing with no hidden fees. Swipe to explore all 5 treatments.',
    pricingIncludedLabel: 'Included in plan:',
    pricingPlans: [
      {
        id: 'price-general',
        serviceTitle: 'General Dental Checkup',
        price: 'AED 350',
        unit: 'per visit',
        duration: '45 min session',
        slotLabel: 'Checkup Photo Slot',
        summary: 'Complete preventive assessment, digital X-ray scan, and gentle ultrasonic polishing.',
        features: [
          'Full oral & gum health screening',
          'Digital panoramic X-ray imaging',
          'Ultrasonic scaling & stain polish',
          'Personalized care roadmap',
        ],
        warranty: 'Follow-up review included',
      },
      {
        id: 'price-whitening',
        serviceTitle: 'Teeth Whitening',
        price: 'AED 1,100',
        unit: 'per session',
        duration: '60 min in-clinic',
        badge: 'Most Popular',
        slotLabel: 'Whitening Photo Slot',
        summary: 'Medical-grade brightening engineered to lift deep stains safely in one visit.',
        features: [
          'Up to 6 shades brighter in 1 visit',
          'Gum barrier & enamel protection',
          'Desensitizing mineral treatment',
          'Home touch-up guidance kit',
        ],
        warranty: '6-month shade check',
      },
      {
        id: 'price-veneers',
        serviceTitle: 'Cosmetic Veneers',
        price: 'AED 1,850',
        unit: 'per tooth',
        duration: '2 – 3 visits',
        slotLabel: 'Veneers Photo Slot',
        summary: 'Ultra-thin hand-layered ceramic veneers designed for natural luminous symmetry.',
        features: [
          'Digital smile preview mock-up',
          'Enamel-preserving preparation',
          'Hand-shaded ceramic porcelain',
          'Precision bite refinement',
        ],
        warranty: '5-year ceramic warranty',
      },
      {
        id: 'price-implants',
        serviceTitle: 'Dental Implants',
        price: 'AED 4,500',
        unit: 'per implant',
        duration: '3 – 6 months',
        slotLabel: 'Implants Photo Slot',
        summary: 'Biocompatible titanium implant placed via 3D guided surgery with zirconia crown.',
        features: [
          'CBCT 3D bone volume assessment',
          'Swiss-grade titanium fixture',
          'Custom abutment & zirconia crown',
          'All post-op healing reviews',
        ],
        warranty: '10-year structural warranty',
      },
      {
        id: 'price-ortho',
        serviceTitle: 'Orthodontics (Aligners)',
        price: 'AED 7,900',
        unit: 'full plan',
        duration: '12 – 18 months',
        slotLabel: 'Aligners Photo Slot',
        summary: 'Discreet custom clear aligners planned with 3D digital movement forecasting.',
        features: [
          '3D intraoral arch scan included',
          'Complete sequential aligner sets',
          'Progress checkups every 6 weeks',
          'Final retainer pair included',
        ],
        warranty: '2-year alignment guarantee',
      },
    ],
    resultsKicker: 'Real Results',
    resultsHeading: 'See The Difference',
    resultsSub: 'Natural-looking results for a brighter, healthier smile.',
    viewResultsBtn: 'View Before & After',
    beforeLabel: 'Before',
    afterLabel: 'After',
    beforeFrame: 'Before Visual Frame',
    afterFrame: 'After Visual Frame',
    testimonialsKicker: 'What Our Patients Say',
    testimonialsSub: 'Real stories. Real smiles.',
    avatarLabel: 'Avatar',
    testimonials: [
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
    ],
    faqKicker: 'Frequently Asked Questions',
    faqSub: 'Find quick answers to common questions.',
    faqs: [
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
      {
        id: 'pain-free',
        question: 'Are treatments painful or uncomfortable?',
        answer:
          'We prioritize gentle, pain-free care using modern local anesthesia, quiet electric handpieces, and optional calming techniques for nervous patients.',
      },
      {
        id: 'emergency-visits',
        question: 'Do you offer same-day dental emergencies?',
        answer:
          'Yes. We reserve daily urgent slots for severe toothache, chipped teeth, lost crowns, or swelling—message us on WhatsApp for the fastest triage.',
      },
      {
        id: 'aligners-care',
        question: 'How many hours a day should I wear clear aligners?',
        answer:
          'Clear aligners work best when worn 20 to 22 hours daily, removed only for meals, hot drinks, brushing, and flossing for smooth on-schedule results.',
      },
    ],
    contactKicker: 'Visit Our Clinic',
    contactSub: 'Book your visit or get in touch.',
    address: '123 Wellness Street, Dubai, UAE',
    phone: '+213 674 361 675',
    email: 'hello@smileaura.ae',
    hours: 'Mon – Sat · 9:00 AM – 8:00 PM',
    mapFrameLabel: '123 Wellness St, Dubai',
    openMapBtn: 'Open Map',
    ctaHeading: 'Ready to Get Your Dream Smile?',
    ctaSub: 'Book your appointment today.',
    copyright: '© 2026 SmileAura Dental Clinic. All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    linktreeLabel: 'Linktree',
    whatsappLabel: 'WhatsApp',
    whatsappMessage: 'Hello SmileAura Dental Clinic, I would like to book an appointment.',
    modal: {
      bookTitle: 'Book an Appointment',
      videoTitle: 'Clinic Tour Preview',
      aboutTitle: 'About SmileAura Clinic',
      resultsTitle: 'Before & After Cases',
      doctorCredentials: 'Credentials',
      doctorLanguages: 'Languages',
      doctorExperience: 'Experience',
      doctorAvailability: 'Clinic Hours',
      bookWithDoctor: (name) => `Book with ${name}`,
      receivedTitle: 'Request Received',
      receivedDesc: (name, service) =>
        `Thank you, ${name}. Our reception team will contact you shortly to confirm your ${service} appointment.`,
      backBtn: 'Back to Page',
      fullName: 'Full Name',
      phoneNumber: 'Phone Number',
      emailAddress: 'Email Address',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      timeSlots: ['Morning (9 AM – 12 PM)', 'Afternoon (12 PM – 4 PM)', 'Evening (4 PM – 8 PM)'],
      notesLabel: 'Notes or Requests',
      notesPlaceholder: 'Share symptoms, preferred doctor, or questions…',
      optionalLabel: 'Optional',
      dentalService: 'Dental Service',
      selectServicePlaceholder: 'Choose a treatment or plan',
      confirmRequest: 'Confirm & Send via WhatsApp',
      sendWhatsappBooking: 'Open in WhatsApp Now',
      directWhatsappHint: 'Your complete booking summary and note are sent directly to our clinic WhatsApp.',
      whatsappSummaryIntro: 'Hello SmileAura Dental Clinic, I would like to request an appointment:',
      formErrorRequired: 'Please enter your name, phone number, and email address.',
      formErrorEmail: 'Please provide a valid email address.',
      typicalDuration: 'Typical Duration:',
      warrantyLabel: 'Coverage / Guarantee:',
      bookServicePrefix: 'Book',
      videoActive: 'Clinic Suite Tour Playing',
      videoIdle: 'Watch Clinic Tour',
      videoSub: 'Sunlit treatment suite · Dubai',
      videoDesc:
        'Walk through our reception lounge, digital imaging suite, and private consultation rooms designed around calm patient comfort.',
      aboutModalDesc:
        'SmileAura Dental Clinic brings together specialized clinicians, 3D CBCT digital planning, and minimally invasive protocols inside one calm clinical environment in Dubai.',
      aboutFeatures: [
        { title: 'Digital Scanning', desc: 'Precision intraoral imaging without messy putty trays.' },
        { title: 'Clinical Hygiene', desc: 'Hospital-grade sterilization tracked for every room.' },
        { title: 'Board Specialists', desc: 'Dedicated doctors across implants, ortho, and aesthetics.' },
      ],
      bookConsultation: 'Book Consultation',
    },
    galleryKicker: 'Clinic Gallery',
    galleryHeading: 'Inside SmileAura',
    gallerySub: 'Calm sunlit spaces paired with precision clinical technology.',
    galleryItems: [
      { id: 'gal-reception', title: 'Reception Lounge', caption: 'Warm travertine welcome space flooded with daylight' },
      { id: 'gal-suite', title: 'Signature Treatment Suite', caption: 'Ergonomic navy clinical chair with panoramic view' },
      { id: 'gal-digital', title: '3D Digital Diagnostics', caption: 'Intraoral scanning & guided smile simulation room' },
      { id: 'gal-whitening', title: 'Whitening Care Studio', caption: 'Enamel-safe medical brightening formulations' },
      { id: 'gal-aligners', title: 'Clear Aligner Lab', caption: 'Custom sequential transparent orthodontic trays' },
      { id: 'gal-implants', title: 'Precision Implant Center', caption: 'Biocompatible titanium & hand-layered porcelain crowns' },
    ],
    resultCases: [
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
        title: 'In-Office Medical Whitening',
        treatment: 'Clinical Teeth Whitening',
        duration: '1 Visit · 60 Minutes',
        beforeNote: 'Warm coffee & surface enamel stains',
        afterNote: 'Up to 6 shades brighter with natural translucency',
      },
      {
        id: 'case-3',
        title: 'Clear Aligner Arch Correction',
        treatment: 'Digital Clear Aligners',
        duration: '14 Months',
        beforeNote: 'Mild anterior crowding & midline shift',
        afterNote: 'Aligned dental arch & harmonious bite',
      },
      {
        id: 'case-4',
        title: 'Ultra-Thin Ceramic Veneers',
        treatment: 'Custom Hand-Layered Veneers',
        duration: '2 Visits · 12 Days',
        beforeNote: 'Worn edges & uneven shade harmony',
        afterNote: 'Luminous pearly finish & facial balance',
      },
      {
        id: 'case-5',
        title: 'Guided Implant Restoration',
        treatment: 'Titanium Implant & Zirconia Crown',
        duration: '16 Weeks',
        beforeNote: 'Weakened tooth tone & structural spacing',
        afterNote: 'Strong symmetrical crown matching natural teeth',
      },
    ],
  },
  ar: {
    brandName: 'سمايل أورا',
    brandSub: 'عيادة الأسنان',
    switchLabel: 'EN',
    headerNav: [
      { label: 'الخدمات', section: 'services' },
      { label: 'النتائج', section: 'results' },
      { label: 'الأسعار', section: 'pricing' },
      { label: 'المعرض', section: 'gallery' },
      { label: 'تواصل', section: 'contact' },
    ],
    footerNav: [
      { label: 'الخدمات', section: 'services' },
      { label: 'عن العيادة', section: 'about' },
      { label: 'الأطباء', section: 'specialists' },
      { label: 'النتائج', section: 'results' },
      { label: 'الأسعار', section: 'pricing' },
      { label: 'المعرض', section: 'gallery' },
      { label: 'الأسئلة', section: 'faq' },
      { label: 'تواصل معنا', section: 'contact' },
    ],
    bookBtn: 'حجز موعد',
    bookNowWhatsapp: 'احجز الآن',
    watchVideo: 'شاهد الفيديو',
    heroBadge: 'رعاية أسنان متميزة',
    heroLinesDesktop: ['ابتسامتك المثالية', 'أولويتنا الأولى'],
    heroLinesMobile: ['ابتسامتك', 'المثالية،', 'أولويتنا'],
    heroSub: 'رعاية أسنان متقدمة في عيادة حديثة، لابتسامة أكثر صحة وثقة.',
    heroSlotLabel: 'مساحة الهيرو',
    heroSlotSub: 'إطار بورتريه جانبي (بدون صورة)',
    heroSlotDim: 'العمود 48% · ارتفاع كامل',
    noImageShort: 'بدون صورة',
    stats: [
      { id: 'experience', value: '10+', label: 'سنوات خبرة' },
      { id: 'patients', value: '25K+', label: 'مريض سعيد' },
      { id: 'rating', value: '4.9/5', label: 'تقييم العيادة' },
    ],
    servicesKicker: 'خدماتنا',
    servicesHeading: 'حلول شاملة لطب الأسنان',
    exploreServices: 'استعراض جميع الخدمات',
    services: AR_SERVICES,
    mobileServices: [
      ...AR_SERVICES,
      {
        id: 'pediatric-dentistry',
        title: 'طب أسنان الأطفال',
        lines: ['طب أسنان', 'الأطفال'],
        icon: 'pediatric',
        summary:
          'زيارات وقائية وعلاجية لطيفة ومريحة مصممة خصيصاً لغرس عادات عناية صحية بالأسنان لدى الأطفال بثقة واطمئنان.',
        duration: '30 دقيقة للزيارة',
        highlights: [
          'فحوصات أولى ودودة ومتابعة النمو',
          'وقاية بالفلورايد وسادات الشقوق',
          'إرشادات للأهل حول الروتين اليومي',
        ],
      },
    ],
    aboutKicker: 'عن سمايل أورا',
    aboutHeading: ['رعاية أسنان متخصصة', 'يمكنك الوثوق بها'],
    aboutBody:
      'في سمايل أورا نجمع بين أحدث التقنيات والاهتمام الإنساني لتقديم خطط علاجية مخصصة تناسب كل ابتسامة.',
    aboutSlotLabel: 'مساحة صورة العيادة',
    aboutSlotSub: 'إطار غرفة العلاج الحديثة (بدون صورة)',
    aboutSlotDim: 'العمود 53.2% · نسبة 1.62:1',
    learnMore: 'اعرف المزيد',
    specialistsKicker: 'فريق الأطباء',
    specialistsSub: 'نخبة متخصصة من خبراء طب الأسنان.',
    viewDoctorProfile: 'عرض الملف',
    specialists: [
      {
        id: 'layla-hassan',
        name: 'د. ليلى حسن',
        role: 'تجميل الأسنان',
        slotLabel: 'إطار الطبيب 01',
        experience: '12 عاماً من الخبرة السريرية',
        languages: 'العربية، الإنجليزية',
        credentials: 'ماجستير تجميل وتصميم الابتسامة',
        bio: 'متخصصة في عدسات الفينير فائقة الرقة والتصميم الرقمي للابتسامة بأسلوب يحافظ على مينا الأسنان الطبيعية.',
        availability: 'الإثنين، الثلاثاء، الخميس · 10 ص – 6 م',
      },
      {
        id: 'ahmed-maher',
        name: 'د. أحمد ماهر',
        role: 'تقويم الأسنان',
        slotLabel: 'إطار الطبيب 02',
        experience: '14 عاماً من الخبرة السريرية',
        languages: 'العربية، الإنجليزية',
        credentials: 'زمالة الكلية الملكية لتقويم الأسنان',
        bio: 'خبير في تصحيح إطباق الأسنان والتقويم الشفاف المصمم بمحاكاة ثلاثية الأبعاد للمراهقين والبالغين.',
        availability: 'الأحد، الثلاثاء، الأربعاء · 11 ص – 7 م',
      },
      {
        id: 'sara-nabil',
        name: 'د. سارة نبيل',
        role: 'طب الأسنان العام',
        slotLabel: 'إطار الطبيب 03',
        experience: '9 أعوام من الخبرة السريرية',
        languages: 'العربية، الإنجليزية، الفرنسية',
        credentials: 'دكتوراه طب الأسنان الوقائي والترميمي',
        bio: 'تركّز على الفحوصات الوقائية اللطيفة وتنظيف اللثة بالموجات فوق الصوتية والعلاج بدون ألم للعائلات والأطفال.',
        availability: 'الإثنين – الجمعة · 9 ص – 5 م',
      },
      {
        id: 'karim-tarek',
        name: 'د. كريم طارق',
        role: 'زراعة الأسنان',
        slotLabel: 'إطار الطبيب 04',
        experience: '15 عاماً من الخبرة السريرية',
        languages: 'العربية، الإنجليزية',
        credentials: 'دكتوراه زراعة وجراحة الفم',
        bio: 'يجري زراعات التيتانيوم والزركونيا الموجهة رقمياً بدقة عالية مع الحفاظ على عظم الفك وتركيب تيجان طبيعية.',
        availability: 'الإثنين، الأربعاء، السبت · 10 ص – 6 م',
      },
    ],
    pricingKicker: 'باقات الأسعار',
    pricingHeading: 'أسعار واضحة وشفافة',
    pricingSub: 'تكاليف محددة بدون رسوم خفية. مرّر لاستعراض الخدمات الـ 5 بالكامل.',
    pricingIncludedLabel: 'تشمل الباقة:',
    pricingPlans: [
      {
        id: 'price-general',
        serviceTitle: 'الفحص والتنظيف العام',
        price: '350 د.إ',
        unit: 'للزيارة',
        duration: '45 دقيقة',
        slotLabel: 'مساحة صورة الفحص',
        summary: 'فحص وقائي شامل مع أشعة رقمية وتنظيف وتلميع لطيف بالموجات فوق الصوتية.',
        features: [
          'فحص كامل للأسنان وصحة اللثة',
          'أشعة بانوراما رقمية حديثة',
          'إزالة الجير وتلميع التصبغات',
          'خطة عناية شخصية واضحة',
        ],
        warranty: 'تشمل مراجعة متابعة',
      },
      {
        id: 'price-whitening',
        serviceTitle: 'تبييض الأسنان',
        price: '1,100 د.إ',
        unit: 'للجلسة',
        duration: '60 دقيقة بالعيادة',
        badge: 'الأكثر طلباً',
        slotLabel: 'مساحة صورة التبييض',
        summary: 'تفتيح طبي متقدم لإزالة التصبغات العميقة بأمان خلال زيارة واحدة.',
        features: [
          'تفتيح حتى 6 درجات في جلسة واحدة',
          'عزل وحماية كاملة للثة والمينا',
          'جل علاجي لتقليل الحساسية',
          'إرشادات عناية للحفاظ على اللون',
        ],
        warranty: 'فحص اللون بعد 6 أشهر',
      },
      {
        id: 'price-veneers',
        serviceTitle: 'عدسات الفينير التجميلية',
        price: '1,850 د.إ',
        unit: 'للسن الواحد',
        duration: '2 – 3 زيارات',
        slotLabel: 'مساحة صورة الفينير',
        summary: 'قشور بورسلين رقيقة مصممة يدوياً لتناسق وإشراقة طبيعية متكاملة.',
        features: [
          'معاينة رقمية لشكل الابتسامة',
          'تحضير محافظ يحمي المينا',
          'بورسلين خزفي مطابق للون الطبيعي',
          'ضبط دقيق لتوازن الإطباق',
        ],
        warranty: 'ضمان 5 سنوات على السيراميك',
      },
      {
        id: 'price-implants',
        serviceTitle: 'زراعة الأسنان',
        price: '4,500 د.إ',
        unit: 'للغرسة الواحدة',
        duration: '3 – 6 أشهر',
        slotLabel: 'مساحة صورة الزراعة',
        summary: 'غرسة تيتانيوم معتمدة تُنفذ بتوجيه رقمي ثلاثي الأبعاد مع تاج زركونيا.',
        features: [
          'تقييم العظم بالأشعة المقطعية CBCT',
          'غرسة تيتانيوم سويسرية عالية الجودة',
          'دعامة مخصصة وتاج زركونيا طبيعي',
          'جميع زيارات المتابعة بعد الجراحة',
        ],
        warranty: 'ضمان هيكلي 10 سنوات',
      },
      {
        id: 'price-ortho',
        serviceTitle: 'التقويم الشفاف',
        price: '7,900 د.إ',
        unit: 'خطة كاملة',
        duration: '12 – 18 شهراً',
        slotLabel: 'مساحة صورة التقويم',
        summary: 'قوالب تقويم شفافة ومريحة مصممة بتخطيط رقمي ثلاثي الأبعاد.',
        features: [
          'مسح رقمي ثلاثي الأبعاد للأسنان',
          'جميع أطقم القوالب الشفافة',
          'مراجعات متابعة كل 6 أسابيع',
          'مثبّت نهائي للأسنان مجاناً',
        ],
        warranty: 'ضمان سنتين على التنظيم',
      },
    ],
    resultsKicker: 'نتائج حقيقية',
    resultsHeading: 'شاهد الفرق بنفسك',
    resultsSub: 'نتائج طبيعية لابتسامة أكثر إشراقاً وصحة.',
    viewResultsBtn: 'عرض قبل وبعد',
    beforeLabel: 'قبل',
    afterLabel: 'بعد',
    beforeFrame: 'إطار قبل العلاج',
    afterFrame: 'إطار بعد العلاج',
    testimonialsKicker: 'آراء مرضانا',
    testimonialsSub: 'قصص حقيقية وابتسامات واثقة.',
    avatarLabel: 'صورة',
    testimonials: [
      {
        id: 'sarah-m',
        quote: '«رعاية احترافية وفريق متعاون جداً. أنا في غاية السعادة بابتسامتي الجديدة!»',
        author: 'سارة م.',
        treatment: 'فينير البورسلين والتبييض',
        rating: 5,
      },
      {
        id: 'omar-k',
        quote: '«كل موعد يبدأ في وقته تماماً، والأطباء يشرحون كل خطوة بوضوح وهدوء دون استعجال.»',
        author: 'عمر ك.',
        treatment: 'زراعة الأسنان',
        rating: 5,
      },
      {
        id: 'nadia-r',
        quote: '«من أول مسح رقمي حتى آخر قالب تقويم، كانت التجربة بأكملها مريحة وشفافة.»',
        author: 'نادية ر.',
        treatment: 'تقويم الأسنان الشفاف',
        rating: 5,
      },
    ],
    faqKicker: 'الأسئلة الشائعة',
    faqSub: 'إجابات سريعة على أكثر الاستفسارات شيوعاً.',
    faqs: [
      {
        id: 'implant-time',
        question: 'كم تستغرق زراعة الأسنان؟',
        answer:
          'تستغرق معظم حالات زراعة الأسنان ما بين 3 إلى 6 أشهر من الغرس وحتى تركيب التاج النهائي، مما يتيح اندماج الغرسة بأمان مع عظم الفك لقوة دائمة.',
      },
      {
        id: 'whitening-safe',
        question: 'هل تبييض الأسنان آمن؟',
        answer:
          'نعم، يتم التبييض داخل العيادة تحت إشراف الطبيب باستخدام مواد طبية آمنة مع حماية اللثة وتطبيق جل مخصص لتقليل الحساسية.',
      },
      {
        id: 'accept-insurance',
        question: 'هل تقبلون التأمين الطبي؟',
        answer:
          'نتعامل مع معظم شركات التأمين الطبي المحلية والدولية، ونجهّز جميع المستندات والفواتير التفصيلية اللازمة لتسهيل المطالبات.',
      },
      {
        id: 'pain-free',
        question: 'هل الإجراءات العلاجية مؤلمة؟',
        answer:
          'نحرص على تجربة هادئة بدون ألم عبر التخدير الموضعي الحديث والأجهزة الصامتة الدقيقة وخيارات التهدئة للمرضى الذين يشعرون بالقلق.',
      },
      {
        id: 'emergency-visits',
        question: 'هل تتوفر مواعيد طوارئ في نفس اليوم؟',
        answer:
          'نعم، نخصص مواعيد يومية للحالات الطارئة مثل آلام الأسنان الحادة أو الكسور أو التورم. راسلنا عبر واتساب للحصول على أسرع تنسيق.',
      },
      {
        id: 'aligners-care',
        question: 'كم ساعة يجب ارتداء التقويم الشفاف يومياً؟',
        answer:
          'يعمل التقويم الشفاف بأفضل كفاءة عند ارتدائه من 20 إلى 22 ساعة يومياً، ويُزال فقط أثناء الأكل والمشروبات الساخنة وتنظيف الأسنان.',
      },
    ],
    contactKicker: 'زوروا عيادتنا',
    contactSub: 'احجز زيارتك أو تواصل معنا مباشرة.',
    address: '123 شارع ويلنس، دبي، الإمارات',
    phone: '+213 674 361 675',
    email: 'hello@smileaura.ae',
    hours: 'الإثنين – السبت · 9:00 ص – 8:00 م',
    mapFrameLabel: '123 شارع ويلنس، دبي',
    openMapBtn: 'فتح الخريطة',
    ctaHeading: 'مستعد للحصول على ابتسامة أحلامك؟',
    ctaSub: 'احجز موعدك اليوم بسهولة.',
    copyright: '© 2026 عيادة سمايل أورا للأسنان. جميع الحقوق محفوظة.',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
    linktreeLabel: 'Linktree',
    whatsappLabel: 'واتساب',
    whatsappMessage: 'مرحباً عيادة سمايل أورا للأسنان، أرغب في حجز موعد.',
    modal: {
      bookTitle: 'حجز موعد جديد',
      videoTitle: 'معاينة جولة العيادة',
      aboutTitle: 'عن عيادة سمايل أورا',
      resultsTitle: 'حالات قبل وبعد',
      doctorCredentials: 'المؤهلات العلمية',
      doctorLanguages: 'اللغات',
      doctorExperience: 'الخبرة',
      doctorAvailability: 'مواعيد العيادة',
      bookWithDoctor: (name) => `احجز موعداً مع ${name}`,
      receivedTitle: 'تم استلام طلبك',
      receivedDesc: (name, service) =>
        `شكراً لك يا ${name}. سيتواصل معك فريق الاستقبال قريباً لتأكيد موعد ${service}.`,
      backBtn: 'العودة للصفحة',
      fullName: 'الاسم الكامل',
      phoneNumber: 'رقم الهاتف',
      emailAddress: 'البريد الإلكتروني',
      preferredDate: 'التاريخ المفضل',
      preferredTime: 'الفترة المفضلة',
      timeSlots: ['صباحاً (9 ص – 12 م)', 'ظهراً (12 م – 4 م)', 'مساءً (4 م – 8 م)'],
      notesLabel: 'ملاحظات إضافية',
      notesPlaceholder: 'اذكر أي أعراض، طبيب مفضل، أو استفسار…',
      optionalLabel: 'اختياري',
      dentalService: 'الخدمة المطلوبة',
      selectServicePlaceholder: 'اختر الخدمة أو الباقة',
      confirmRequest: 'تأكيد وإرسال عبر واتساب',
      sendWhatsappBooking: 'إرسال الطلب عبر واتساب الآن',
      directWhatsappHint: 'سيتم إرسال تفاصيل حجزك وملاحظتك مباشرة إلى واتساب العيادة الحقيقي.',
      whatsappSummaryIntro: 'مرحباً عيادة سمايل أورا للأسنان، أرغب في حجز موعد بالتفاصيل التالية:',
      formErrorRequired: 'يرجى إدخال الاسم ورقم الهاتف والبريد الإلكتروني.',
      formErrorEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      typicalDuration: 'المدة التقريبية:',
      warrantyLabel: 'الضمان والتغطية:',
      bookServicePrefix: 'احجز',
      videoActive: 'جاري تشغيل جولة العيادة',
      videoIdle: 'شاهد جولة العيادة',
      videoSub: 'جناح العلاج الحديث · دبي',
      videoDesc:
        'تعرّف على صالة الاستقبال، جناح التصوير الرقمي، وغرف الاستشارة الخاصة المصممة لراحة المرضى.',
      aboutModalDesc:
        'تجمع عيادة سمايل أورا للأسنان بين الأطباء المتخصصين والتخطيط الرقمي ثلاثي الأبعاد والبروتوكولات اللطيفة داخل بيئة علاجية هادئة في دبي.',
      aboutFeatures: [
        { title: 'مسح رقمي', desc: 'تصوير دقيق للأسنان دون الحاجة لقوالب تقليدية.' },
        { title: 'تعقيم طبي', desc: 'بروتوكولات تعقيم معتمدة تُتابع لكل غرفة علاج.' },
        { title: 'أطباء خبراء', desc: 'فريق متخصص في الزراعة والتقويم والتجميل.' },
      ],
      bookConsultation: 'حجز استشارة',
    },
    galleryKicker: 'معرض العيادة',
    galleryHeading: 'جولة داخل سمايل أورا',
    gallerySub: 'مساحات هادئة مضيئة تجهز بأحدث تقنيات طب الأسنان الرقمي.',
    galleryItems: [
      { id: 'gal-reception', title: 'صالة الاستقبال', caption: 'تصميم رخامي دافئ يفيض بالضوء الطبيعي' },
      { id: 'gal-suite', title: 'جناح العلاج الرئيسي', caption: 'كرسي علاج مريح بإطلالة هادئة ومريحة' },
      { id: 'gal-digital', title: 'مختبر التشخيص الرقمي', caption: 'مسح ثلاثي الأبعاد وتصميم رقمي للابتسامة' },
      { id: 'gal-whitening', title: 'وحدة تبييض الأسنان', caption: 'تركيبات تفتيح طبية آمنة تحمي المينا' },
      { id: 'gal-aligners', title: 'قوالب التقويم الشفاف', caption: 'أطقم شفافة مصممة بدقة لكل مرحلة' },
      { id: 'gal-implants', title: 'مركز زراعة الأسنان', caption: 'غرسات تيتانيوم وتيجان بورسلين طبيعية' },
    ],
    resultCases: [
      {
        id: 'case-1',
        title: 'تبييض الابتسامة وعدسات الفينير',
        treatment: 'فينير بورسلين + تبييض',
        duration: 'زيارتان · 10 أيام',
        beforeNote: 'تصبغات وتفاوت بسيط في الحواف',
        afterNote: 'تناسق متوازن وإشراقة طبيعية',
      },
      {
        id: 'case-2',
        title: 'تبييض الأسنان الطبي بالعيادة',
        treatment: 'تبييض طبي متقدم',
        duration: 'جلسة واحدة · 60 دقيقة',
        beforeNote: 'تصبغات القهوة واصفرار سطحي',
        afterNote: 'تفتيح حتى 6 درجات بلون طبيعي',
      },
      {
        id: 'case-3',
        title: 'تعديل الصفّ الأمامي بالتقويم الشفاف',
        treatment: 'تقويم شفاف رقمي',
        duration: '14 شهراً',
        beforeNote: 'ازدحام خفيف وانحراف بسيط',
        afterNote: 'قوس أسنان متناسق وإطباق سليم',
      },
      {
        id: 'case-4',
        title: 'عدسات السيراميك فائقة الرقة',
        treatment: 'فينير خزفي مخصص',
        duration: 'زيارتان · 12 يوماً',
        beforeNote: 'تآكل خفيف وتفاوت في درجة اللون',
        afterNote: 'إشراقة لؤلؤية متناسقة مع الوجه',
      },
      {
        id: 'case-5',
        title: 'ترميم وزراعة موجهة رقمياً',
        treatment: 'غرسة تيتانيوم وتاج زركونيا',
        duration: '16 أسبوعاً',
        beforeNote: 'فراغ وتباعد بسيط بين الأسنان',
        afterNote: 'تاج طبيعي قوي مطابق للأسنان المجاورة',
      },
    ],
  },
};
