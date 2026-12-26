'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Play,
  ShieldCheck,
  Users,
  Star,
  Stethoscope,
  ScanLine,
  Sparkles,
  ShieldPlus,
  SmilePlus,
  Baby,
  Plus,
  Minus,
  MapPin,
  Phone,
  Mail,
  Smile,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Globe,
  Link2,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/clinic-data';
import { CLINIC_IMAGES, getSpecialistImage } from '@/lib/clinic-images';
import { SITE_CONTENT, LINKTREE_URL, type Lang } from '@/lib/translations';
import { BrandMark } from './BrandMark';
import { LinedKicker } from './LinedKicker';
import { MonogramPortrait } from './MonogramPortrait';
import { ResultsShowcase } from './ResultsShowcase';
import { PricingSlider } from './PricingSlider';
import { GallerySection } from './GallerySection';
import { MapActionButtons } from './MapActionButtons';
import { InteractiveClinicMap } from './InteractiveClinicMap';
import { ClinicModals, type ModalState } from './ClinicModals';
import { SmileAuraMobileTemplate } from './SmileAuraMobileTemplate';
import { FloatingWhatsApp } from './FloatingWhatsApp';

function ServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  const iconClass =
    'w-[clamp(42px,3.6vw,54px)] h-[clamp(42px,3.6vw,54px)] text-[#0E253F]';
  switch (type) {
    case 'general':
      return <Stethoscope className={iconClass} strokeWidth={1.4} />;
    case 'orthodontics':
      return <ScanLine className={iconClass} strokeWidth={1.4} />;
    case 'whitening':
      return <Sparkles className={iconClass} strokeWidth={1.4} />;
    case 'implants':
      return <ShieldPlus className={iconClass} strokeWidth={1.4} />;
    case 'cosmetic':
      return <SmilePlus className={iconClass} strokeWidth={1.4} />;
    case 'pediatric':
      return <Baby className={iconClass} strokeWidth={1.4} />;
  }
}

export function SmileAuraTemplate() {
  const [lang, setLang] = useState<Lang>('en');
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const content = SITE_CONTENT[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  const activeTestimonial =
    content.testimonials[testimonialIdx % content.testimonials.length];

  const handlePrevTestimonial = () => {
    setTestimonialIdx(
      (prev) => (prev - 1 + content.testimonials.length) % content.testimonials.length
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % content.testimonials.length);
  };

  const openBooking = (defaultService?: string, defaultDoctor?: string) => {
    setModal({ type: 'book', defaultService, defaultDoctor });
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Dedicated Mobile Layout (< 768px) */}
      <div className="md:hidden">
        <SmileAuraMobileTemplate
          lang={lang}
          content={content}
          onToggleLang={toggleLang}
          onOpenModal={setModal}
          activeKey={activeKey}
          onSelectKey={setActiveKey}
        />
      </div>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <div className="hidden md:block w-full bg-white">
        {/* ═══════════════════════════════════════════════════
            SECTION 1: ALWAYS-FIXED 3-ZONE TOP HEADER + LANG SWITCH
        ═══════════════════════════════════════════════════ */}
        <header className="fixed top-0 inset-x-0 z-50 w-full bg-white/97 border-b border-[#DCE4EE] shadow-[0_1px_12px_rgba(14,37,63,0.05)]">
          <div className="w-full px-4 lg:px-[4%] h-[84px] flex items-center justify-between gap-3 lg:gap-6">
            <a
              href="#top"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E253F] rounded-xl"
            >
              <BrandMark name={content.brandName} subtitle={content.brandSub} />
            </a>

            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-3.5 lg:gap-[clamp(22px,2.4vw,42px)]"
            >
              {content.headerNav.map((link) => (
                <a
                  key={link.section}
                  href={`#${link.section}`}
                  onClick={() => setActiveKey(`nav-${link.section}`)}
                  className={`px-3 py-1 rounded-full border text-[14.5px] lg:text-[clamp(16.5px,1.26vw,19px)] font-medium text-[#1E2E42] hover:text-[#0E253F] transition-all whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-2 decoration-[#0E253F]/40 ${
                    activeKey === `nav-${link.section}`
                      ? 'neon-active bg-white text-[#0E253F]'
                      : 'border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 lg:gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Switch language"
                className="inline-flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-2 lg:py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[14px] lg:text-[clamp(15px,1.15vw,16.5px)] font-semibold hover:bg-[#EEF3F9] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Globe className="w-4 h-4 lg:w-4.5 lg:h-4.5 shrink-0" strokeWidth={1.9} />
                <span>{content.switchLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveKey('book-header');
                  openBooking();
                }}
                className={`inline-flex items-center gap-1.5 lg:gap-2 px-4 lg:px-[clamp(20px,1.8vw,28px)] py-2 lg:py-2.5 rounded-full bg-[#0E253F] text-white text-[14px] lg:text-[clamp(15px,1.2vw,17.5px)] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeKey === 'book-header' ? 'neon-active' : ''
                }`}
              >
                {isRtl ? 'احجز' : 'Book'}
                <ArrowRight className="w-4 h-4 lg:w-4.5 lg:h-4.5 rtl:rotate-180" strokeWidth={2} />
              </button>
            </div>
          </div>
        </header>

        <div className="w-full overflow-x-auto bg-white">
          <div className="min-w-[1040px] w-full bg-white text-[#0E253F]">
          <main id="top" className="pt-[84px]">
            {/* ═══════════════════════════════════════════════════
                SECTION 2: HERO (EXACT DESKTOP STRUCTURE + SEAMLESS GRADIENT)
            ═══════════════════════════════════════════════════ */}
            <section className="relative w-full bg-gradient-to-br from-white via-[#F8FBFE] to-[#EDF3FA] border-b border-[#E5EDF6] overflow-hidden">
              <div className="w-full grid grid-cols-[50%_50%] items-stretch min-h-[clamp(540px,45vw,680px)]">
                {/* Start Column — Clean Copy Column Paired Tightly With Portrait */}
                <div className="flex flex-col justify-center ps-[6.5%] pe-6 py-[clamp(48px,4.5vw,74px)] z-10">
                  <div className="mb-5">
                    <span className="inline-flex items-center px-6 py-2 rounded-full bg-[#E8F0F9] text-[#0E253F] text-[clamp(15.5px,1.2vw,18.5px)] font-semibold tracking-wide whitespace-nowrap">
                      {content.heroBadge}
                    </span>
                  </div>

                  <h1 className="font-serif text-[clamp(46px,4.8vw,78px)] font-medium text-[#0E253F] leading-[1.04] tracking-[-0.025em]">
                    <span className="block">{content.heroLinesDesktop[0]}</span>
                    <span className="block">{content.heroLinesDesktop[1]}</span>
                  </h1>

                  <p className="mt-6 text-[clamp(19px,1.5vw,24px)] leading-[1.5] font-normal text-[#1E2E42] max-w-[540px]">
                    {content.heroSub}
                  </p>

                  <div className="mt-8 flex flex-nowrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('book-hero');
                        openBooking();
                      }}
                      className={`inline-flex items-center gap-3 px-[clamp(26px,2.2vw,36px)] py-[clamp(14px,1.15vw,17px)] rounded-full bg-[#0E253F] text-white text-[clamp(16.5px,1.26vw,19.5px)] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeKey === 'book-hero' ? 'neon-active' : ''
                      }`}
                    >
                      {content.bookBtn}
                      <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2.1} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('hero-video');
                        setModal({ type: 'video' });
                      }}
                      className={`inline-flex items-center gap-3 pe-4 ps-1 py-1 rounded-full border text-[clamp(16.5px,1.26vw,19.5px)] font-semibold text-[#0E253F] hover:text-[#173558] transition-all whitespace-nowrap shrink-0 cursor-pointer group ${
                        activeKey === 'hero-video'
                          ? 'neon-active bg-white'
                          : 'border-transparent'
                      }`}
                    >
                      <span className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#0E253F] bg-white/90 text-[#0E253F] group-hover:bg-[#EEF3F9] transition-colors shrink-0">
                        <Play className="w-5 h-5 ml-0.5 fill-[#0E253F]" strokeWidth={1.6} />
                      </span>
                      {content.watchVideo}
                    </button>
                  </div>

                  <div className="mt-11 flex items-center gap-[clamp(18px,2.5vw,42px)]">
                    {content.stats.map((stat) => (
                      <div key={stat.id} className="flex items-center gap-3 shrink-0">
                        <span className="flex items-center justify-center text-[#0E253F] shrink-0">
                          {stat.id === 'experience' && (
                            <ShieldCheck className="w-[clamp(30px,2.4vw,38px)] h-[clamp(30px,2.4vw,38px)]" strokeWidth={1.6} />
                          )}
                          {stat.id === 'patients' && (
                            <Users className="w-[clamp(30px,2.4vw,38px)] h-[clamp(30px,2.4vw,38px)]" strokeWidth={1.6} />
                          )}
                          {stat.id === 'rating' && (
                            <Star className="w-[clamp(30px,2.4vw,38px)] h-[clamp(30px,2.4vw,38px)]" strokeWidth={1.6} />
                          )}
                        </span>
                        <div className="flex flex-col leading-tight">
                          <span className="text-[clamp(22px,1.85vw,29px)] font-bold text-[#0E253F] tabular-nums whitespace-nowrap">
                            {stat.value}
                          </span>
                          <span className="text-[clamp(14px,1.12vw,16.5px)] font-medium text-[#1E2E42] mt-0.5 whitespace-nowrap">
                            {stat.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* End Column — Tight Crop Eliminating Built-In White Margin + Silky Gradient Blend */}
                <div className="relative h-full min-h-[540px] overflow-hidden">
                  <Image
                    src={CLINIC_IMAGES.heroDesktop}
                    alt={content.brandName}
                    fill
                    priority
                    quality={82}
                    sizes="(max-width: 1280px) 52vw, 820px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-[96%_10%] rtl:scale-x-[-1]"
                  />
                  {/* Smooth multi-stop atmospheric seam gradient blending portrait into hero background */}
                  <div
                    className="pointer-events-none absolute inset-y-0 start-0 w-[26%] bg-gradient-to-r from-[#F6FAFE] via-[#F6FAFE]/68 via-[38%] to-transparent rtl:bg-gradient-to-l"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F2F7FC]/75 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 3: OUR SERVICES (5 EQUAL COLUMNS)
            ═══════════════════════════════════════════════════ */}
            <section id="services" className="w-full bg-white px-[4%] py-[clamp(48px,4.8vw,74px)]">
              <div className="text-center mb-[clamp(28px,2.8vw,44px)]">
                <LinedKicker>{content.servicesKicker}</LinedKicker>
                <h2 className="mt-2.5 font-serif text-[clamp(32px,3.2vw,48px)] font-medium text-[#0E253F] leading-[1.15]">
                  {content.servicesHeading}
                </h2>
              </div>

              <div className="grid grid-cols-5 gap-[2%] items-stretch">
                {content.services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setActiveKey(`service-${service.id}`);
                      setModal({ type: 'service', service });
                    }}
                    className={`group flex flex-col items-center justify-between text-center rounded-2xl bg-[#EEF3F9] border hover:bg-[#E4EDF7] transition-all px-[10%] py-[clamp(26px,2.5vw,38px)] min-h-[clamp(210px,17vw,258px)] cursor-pointer ${
                      activeKey === `service-${service.id}`
                        ? 'neon-active bg-white'
                        : 'border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <ServiceIcon type={service.icon} />
                    </div>

                    <span className="mt-4 text-[clamp(17px,1.45vw,22px)] font-medium text-[#0E253F] leading-[1.3]">
                      {service.lines.map((line) => (
                        <span key={line} className="block whitespace-nowrap">
                          {line}
                        </span>
                      ))}
                    </span>

                    <span
                      className={`mt-5 inline-flex items-center justify-center w-10 h-10 rounded-full border shadow-xs transition-all duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                        activeKey === `service-${service.id}`
                          ? 'bg-[#0E253F] border-[#2f96ff] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#0E253F] group-hover:bg-[#0E253F] group-hover:border-[#0E253F] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2.1} />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 4: ABOUT SMILEAURA (53.2% BLEED / 46.8%)
            ═══════════════════════════════════════════════════ */}
            <section id="about" className="w-full bg-white py-[clamp(16px,2vw,32px)]">
              <div className="w-full grid grid-cols-[53.2%_46.8%] items-center">
                <div className="relative w-full aspect-[1.62/1] overflow-hidden border-y border-e border-[#DCE4EE] bg-[#EEF3F9]">
                  <Image
                    src={CLINIC_IMAGES.clinicInterior}
                    alt={content.aboutHeading.join(' ')}
                    fill
                    sizes="(max-width: 1280px) 55vw, 820px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </div>

                <div className="ps-[9%] pe-[8.5%] py-8 flex flex-col justify-center">
                  <LinedKicker align="start">{content.aboutKicker}</LinedKicker>
                  <h2 className="mt-3 font-serif text-[clamp(34px,3.5vw,52px)] font-medium text-[#0E253F] leading-[1.12]">
                    <span className="block">{content.aboutHeading[0]}</span>
                    <span className="block">{content.aboutHeading[1]}</span>
                  </h2>
                  <p className="mt-5 text-[clamp(17px,1.42vw,22px)] leading-[1.55] text-[#1E2E42] max-w-[520px]">
                    {content.aboutBody}
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('about-learn');
                        setModal({ type: 'about' });
                      }}
                      className={`inline-flex items-center gap-3 px-[clamp(24px,2.2vw,34px)] py-[clamp(12px,1vw,16px)] rounded-full bg-[#0E253F] text-white text-[clamp(16px,1.25vw,19px)] font-semibold border hover:bg-[#173558] transition-all whitespace-nowrap cursor-pointer ${
                        activeKey === 'about-learn'
                          ? 'neon-active'
                          : 'border-transparent'
                      }`}
                    >
                      {content.learnMore}
                      <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 5: OUR SPECIALISTS (4 CLICKABLE CARDS)
            ═══════════════════════════════════════════════════ */}
            <section id="specialists" className="w-full bg-white px-[4%] py-[clamp(48px,4.8vw,74px)]">
              <div className="text-center mb-[clamp(28px,2.8vw,42px)]">
                <LinedKicker>{content.specialistsKicker}</LinedKicker>
                <p className="mt-2 text-[clamp(17px,1.45vw,22px)] font-normal text-[#1E2E42]">
                  {content.specialistsSub}
                </p>
              </div>

              <div className="grid grid-cols-4 gap-[2.2%] items-stretch">
                {content.specialists.map((doctor) => (
                  <button
                    key={doctor.id}
                    type="button"
                    onClick={() => {
                      setActiveKey(`doctor-${doctor.id}`);
                      setModal({ type: 'doctor', doctor });
                    }}
                    className={`group flex flex-col text-center rounded-2xl bg-[#EEF3F9] border hover:border-[#0E253F]/40 hover:bg-[#E4EDF7] transition-all overflow-hidden cursor-pointer ${
                      activeKey === `doctor-${doctor.id}`
                        ? 'neon-active bg-white'
                        : 'border-[#DCE4EE]/80'
                    }`}
                  >
                    <div className="relative w-full aspect-[1.08/1] border-b border-[#DCE4EE] bg-[#EEF3F9] overflow-hidden">
                      <Image
                        src={getSpecialistImage(doctor.id)}
                        alt={doctor.name}
                        fill
                        quality={78}
                        sizes="(max-width: 1280px) 24vw, 340px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="w-full px-4 py-[clamp(18px,1.6vw,26px)] text-center flex flex-col items-center justify-center">
                      <h3 className="text-[clamp(18px,1.52vw,23px)] font-bold text-[#0E253F] leading-snug whitespace-nowrap">
                        {doctor.name}
                      </h3>
                      <p className="mt-1 text-[clamp(15px,1.25vw,19px)] font-normal text-[#1E2E42] whitespace-nowrap">
                        {doctor.role}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 6: REAL RESULTS — 5 SWIPEABLE CASES
            ═══════════════════════════════════════════════════ */}
            <section id="results" className="w-full bg-white px-[4%] py-[clamp(12px,1.6vw,24px)] pb-[clamp(44px,4.4vw,68px)]">
              <div className="w-full grid grid-cols-[40%_60%] rounded-2xl overflow-hidden bg-[#EEF3F9] border border-[#DCE4EE]/80 items-stretch min-h-[clamp(340px,28vw,420px)]">
                <div className="flex flex-col justify-center px-[8%] py-10">
                  <LinedKicker align="start">{content.resultsKicker}</LinedKicker>
                  <h2 className="mt-3 font-serif text-[clamp(32px,3.2vw,48px)] font-medium text-[#0E253F] leading-[1.12]">
                    {content.resultsHeading}
                  </h2>
                  <p className="mt-3.5 text-[clamp(17px,1.4vw,22px)] leading-[1.5] text-[#1E2E42] max-w-[390px]">
                    {content.resultsSub}
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('results-btn');
                        setModal({ type: 'results' });
                      }}
                      className={`inline-flex items-center gap-3 px-[clamp(20px,2vw,30px)] py-[clamp(12px,1vw,15px)] rounded-full bg-[#0E253F] text-white text-[clamp(15px,1.22vw,18px)] font-semibold border hover:bg-[#173558] transition-all whitespace-nowrap cursor-pointer ${
                        activeKey === 'results-btn'
                          ? 'neon-active'
                          : 'border-transparent'
                      }`}
                    >
                      {content.viewResultsBtn}
                      <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="w-full h-full border-s border-[#DCE4EE]">
                  <ResultsShowcase content={content} />
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 7: 5-CARD INTERACTIVE PRICING SLIDER
            ═══════════════════════════════════════════════════ */}
            <PricingSlider
              id="pricing"
              content={content}
              activeKey={activeKey}
              onSelectKey={setActiveKey}
              onSelectPlan={(plan) => setModal({ type: 'pricing', plan })}
              onBookPlan={(plan) =>
                openBooking(`${plan.serviceTitle} (${plan.price})`)
              }
            />

            {/* ═══════════════════════════════════════════════════
                SECTION 7B: ARCHITECTURAL CLINIC GALLERY
            ═══════════════════════════════════════════════════ */}
            <GallerySection
              id="gallery"
              content={content}
              activeKey={activeKey}
              onSelectKey={setActiveKey}
              onOpenImage={(index) => setModal({ type: 'gallery', index })}
            />

            {/* ═══════════════════════════════════════════════════
                SECTION 8: TESTIMONIALS (AUTO / 72% / AUTO)
            ═══════════════════════════════════════════════════ */}
            <section className="w-full bg-[#F6F9FC] border-t border-[#E5ECF4] px-[4%] py-[clamp(48px,4.8vw,74px)]">
              <div className="text-center mb-[clamp(24px,2.4vw,38px)]">
                <LinedKicker>{content.testimonialsKicker}</LinedKicker>
                <p className="mt-2 text-[clamp(17px,1.45vw,22px)] font-normal text-[#1E2E42]">
                  {content.testimonialsSub}
                </p>
              </div>

              <div className="w-full grid grid-cols-[auto_minmax(0,72%)_auto] items-center justify-between gap-6">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="flex items-center justify-center w-[clamp(50px,4.2vw,62px)] h-[clamp(50px,4.2vw,62px)] rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-6 h-6 rtl:rotate-180" strokeWidth={1.7} />
                </button>

                <div className="w-full rounded-2xl border border-[#CBD5E1] bg-white px-[5%] py-[clamp(24px,2.4vw,36px)] min-h-[190px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTestimonial.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.2 }}
                      className="w-full grid grid-cols-[24%_76%] items-center gap-[4%]"
                    >
                      <div className="flex justify-center">
                        {activeTestimonial.id === 'sarah-m' ? (
                          <div className="relative w-[clamp(112px,9.8vw,148px)] aspect-square rounded-full overflow-hidden border-2 border-[#DCE4EE] bg-[#EEF3F9] shrink-0 shadow-sm">
                            <Image
                              src={CLINIC_IMAGES.patientSarah}
                              alt={activeTestimonial.author}
                              fill
                              quality={78}
                              sizes="160px"
                              referrerPolicy="no-referrer"
                              className="object-cover object-[74%_24%] scale-[1.55]"
                            />
                          </div>
                        ) : (
                          <MonogramPortrait
                            name={activeTestimonial.author}
                            variant="avatar"
                            className="w-[clamp(112px,9.8vw,148px)] aspect-square shrink-0"
                          />
                        )}
                      </div>

                      <div className="pe-2">
                        <div
                          className="flex items-center gap-1.5 mb-3"
                          aria-label={`${activeTestimonial.rating} out of 5 stars`}
                        >
                          {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-[clamp(20px,1.7vw,26px)] h-[clamp(20px,1.7vw,26px)] text-[#C8962E] fill-[#C8962E]"
                              strokeWidth={1.5}
                            />
                          ))}
                        </div>
                        <blockquote className="text-[clamp(19px,1.65vw,25px)] font-medium text-[#0E253F] leading-[1.45]">
                          {activeTestimonial.quote}
                        </blockquote>
                        <p className="mt-3 text-[clamp(16px,1.35vw,20px)] font-semibold text-[#1E2E42]">
                          {activeTestimonial.author}{' '}
                          <span className="font-normal text-[#3A4D63]">
                            · {activeTestimonial.treatment}
                          </span>
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="flex items-center justify-center w-[clamp(50px,4.2vw,62px)] h-[clamp(50px,4.2vw,62px)] rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-6 h-6 rtl:rotate-180" strokeWidth={1.7} />
                </button>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 9: FAQ & VISIT OUR CLINIC + MAP + GLASSY WA BTN
            ═══════════════════════════════════════════════════ */}
            <section className="w-full bg-white px-[4%] pt-10 pb-[clamp(44px,4.4vw,68px)]">
              <div className="w-full grid grid-cols-[44%_56%] items-start">
                <div id="faq" className="pe-[5%] border-e border-[#DCE4EE]">
                  <LinedKicker align="start">{content.faqKicker}</LinedKicker>
                  <p className="mt-2 text-[clamp(16px,1.3vw,19px)] text-[#1E2E42] mb-5">
                    {content.faqSub}
                  </p>

                  <div className="space-y-3">
                    {content.faqs.map((item) => {
                      const isOpen = openFaqId === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border bg-white overflow-hidden transition-all ${
                            activeKey === `faq-${item.id}`
                              ? 'neon-active'
                              : 'border-[#CBD5E1]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setActiveKey(`faq-${item.id}`);
                              setOpenFaqId(isOpen ? null : item.id);
                            }}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start text-[clamp(17px,1.38vw,20px)] font-semibold text-[#0E253F] hover:bg-[#F7FAFD] transition-colors cursor-pointer"
                          >
                            <span>{item.question}</span>
                            <span className="shrink-0 text-[#0E253F]">
                              {isOpen ? (
                                <Minus className="w-5 h-5" strokeWidth={2.2} />
                              ) : (
                                <Plus className="w-5 h-5" strokeWidth={2.2} />
                              )}
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <p className="px-5 pb-4 pt-2 text-[clamp(15px,1.22vw,18px)] leading-[1.58] text-[#1E2E42] border-t border-[#E8EEF5]">
                                  {item.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div id="contact" className="ps-[5%] flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
                    <div>
                      <LinedKicker align="start">{content.contactKicker}</LinedKicker>
                      <p className="mt-2 text-[clamp(16px,1.25vw,18.5px)] text-[#1E2E42]">
                        {content.contactSub}
                      </p>
                    </div>
                  </div>

                  {/* Clean Horizontal Contact Strip giving the Map full column width */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 mb-5">
                    <div className="flex items-center gap-2.5">
                      <MapPin
                        className="w-5 h-5 text-[#0E253F] shrink-0"
                        strokeWidth={1.9}
                      />
                      <span className="text-[clamp(15px,1.18vw,17.5px)] font-medium text-[#0E253F]">
                        {content.address}
                      </span>
                    </div>
                    <a
                      href={`tel:${content.phone.replace(/\s+/g, '')}`}
                      dir="ltr"
                      className="flex items-center gap-2 text-[clamp(15px,1.18vw,17.5px)] font-medium text-[#0E253F] hover:text-[#173558] tabular-nums whitespace-nowrap"
                    >
                      <Phone
                        className="w-5 h-5 text-[#0E253F] shrink-0"
                        strokeWidth={1.9}
                      />
                      {content.phone}
                    </a>
                    <a
                      href={`mailto:${content.email}`}
                      dir="ltr"
                      className="flex items-center gap-2 text-[clamp(15px,1.18vw,17.5px)] font-medium text-[#0E253F] hover:text-[#173558] whitespace-nowrap"
                    >
                      <Mail
                        className="w-5 h-5 text-[#0E253F] shrink-0"
                        strokeWidth={1.9}
                      />
                      {content.email}
                    </a>
                  </div>

                  {/* Spacious Interactive Clinic Map + Roomy Uncrowded Action Buttons */}
                  <InteractiveClinicMap
                    label={content.mapFrameLabel}
                    address={content.address}
                  />

                  <MapActionButtons content={content} />
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 10: FULL-WIDTH DARK NAVY CTA BANNER
            ═══════════════════════════════════════════════════ */}
            <section className="w-full bg-[#0E253F] text-white">
              <div className="w-full px-[4%] py-[clamp(28px,2.8vw,40px)] flex items-center justify-between gap-8">
                <div className="flex items-center gap-5">
                  <span
                    className="flex items-center justify-center w-14 h-14 rounded-2xl border-2 border-white/75 text-white shrink-0"
                    aria-hidden="true"
                  >
                    <Smile className="w-8 h-8" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h2 className="font-serif text-[clamp(26px,2.5vw,38px)] font-medium text-white leading-tight whitespace-nowrap">
                      {content.ctaHeading}
                    </h2>
                    <p className="mt-1 text-[clamp(17px,1.38vw,20px)] text-white/85 whitespace-nowrap">
                      {content.ctaSub}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveKey('book-banner');
                    openBooking();
                  }}
                  className={`inline-flex items-center gap-3 px-[clamp(24px,2.2vw,34px)] py-[clamp(12px,1vw,16px)] rounded-full bg-white text-[#0E253F] text-[clamp(16px,1.25vw,19px)] font-bold border border-transparent neon-book-pulse-dark hover:bg-[#EEF3F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeKey === 'book-banner' ? 'neon-active-dark' : ''
                  }`}
                >
                  {content.bookBtn}
                  <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2.2} />
                </button>
              </div>
            </section>
          </main>

          {/* ═══════════════════════════════════════════════════
              SECTION 11: FOOTER WITH FULL LINKS + LINKTREE
          ═══════════════════════════════════════════════════ */}
          <footer className="w-full bg-white pb-16">
            <div className="w-full px-[4%] py-[clamp(24px,2.4vw,36px)] flex items-center justify-between gap-6">
              <a href="#top" className="shrink-0">
                <BrandMark
                  compact
                  name={content.brandName}
                  subtitle={content.brandSub}
                />
              </a>

              <nav
                aria-label="Footer navigation"
                className="flex items-center gap-[clamp(14px,1.8vw,28px)]"
              >
                {content.footerNav.map((link) => (
                  <a
                    key={link.section}
                    href={`#${link.section}`}
                    className="text-[clamp(15px,1.18vw,17.5px)] font-medium text-[#1E2E42] hover:text-[#0E253F] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-4 shrink-0">
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="text-[#0E253F] hover:text-[#173558] transition-colors"
                >
                  <Facebook className="w-5.5 h-5.5" strokeWidth={1.8} />
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="text-[#0E253F] hover:text-[#173558] transition-colors"
                >
                  <Instagram className="w-5.5 h-5.5" strokeWidth={1.8} />
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="text-[#0E253F] hover:text-[#173558] transition-colors"
                >
                  <Linkedin className="w-5.5 h-5.5" strokeWidth={1.8} />
                </a>
                <a
                  href="#contact"
                  aria-label="Twitter"
                  className="text-[#0E253F] hover:text-[#173558] transition-colors"
                >
                  <Twitter className="w-5.5 h-5.5" strokeWidth={1.8} />
                </a>
                <a
                  href={LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF3F9] border border-[#CBD5E1] text-[#0E253F] text-[15px] font-bold hover:bg-[#0E253F] hover:text-white transition-colors whitespace-nowrap"
                >
                  <Link2 className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{content.linktreeLabel}</span>
                </a>
              </div>
            </div>

            <div className="border-t border-[#DCE4EE]">
              <div className="w-full px-[4%] py-5 text-center text-[clamp(15px,1.2vw,18px)] text-[#3A4D63] whitespace-nowrap">
                <span>{content.copyright}</span>
                <span className="mx-3" aria-hidden="true">
                  |
                </span>
                <a href="#top" className="hover:text-[#0E253F] transition-colors">
                  {content.privacy}
                </a>
                <span className="mx-3" aria-hidden="true">
                  |
                </span>
                <a href="#top" className="hover:text-[#0E253F] transition-colors">
                  {content.terms}
                </a>
              </div>
            </div>
          </footer>
          </div>
        </div>
      </div>

      {/* Authentic Glassy Floating WhatsApp Capsule across ALL devices */}
      <FloatingWhatsApp
        lang={lang}
        label={content.whatsappLabel}
        message={content.whatsappMessage}
      />

      <ClinicModals
        modal={modal}
        content={content}
        onClose={() => setModal({ type: 'none' })}
        onBookService={(serviceTitle, doctorName) =>
          openBooking(serviceTitle, doctorName)
        }
      />
    </div>
  );
}
