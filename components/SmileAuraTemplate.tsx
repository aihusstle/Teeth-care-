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
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/clinic-data';
import { CLINIC_IMAGES, getSpecialistImage } from '@/lib/clinic-images';
import { SITE_CONTENT, LINKTREE_URL, type Lang } from '@/lib/translations';
import { getSafeExternalUrl } from '@/lib/safe-url';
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
    'w-[clamp(32px,3.6vw,54px)] h-[clamp(32px,3.6vw,54px)] text-[#0E253F]';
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
  const [testimonialDir, setTestimonialDir] = useState<1 | -1>(1);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [showAllSpecialists, setShowAllSpecialists] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [tabletMenuOpen, setTabletMenuOpen] = useState(false);
  const [viewportMode, setViewportMode] = useState<'unknown' | 'mobile' | 'desktop'>('unknown');

  const content = SITE_CONTENT[lang];
  const isRtl = lang === 'ar';
  const visibleSpecialists = showAllSpecialists
    ? content.specialists
    : content.specialists.slice(0, 4);
  const visibleFaqs = showAllFaqs ? content.faqs : content.faqs.slice(0, 5);
  const hiddenFaqsCount = Math.max(0, content.faqs.length - 5);
  const hiddenSpecialistsCount = Math.max(0, content.specialists.length - 4);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setViewportMode(mq.matches ? 'mobile' : 'desktop');
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  const activeTestimonial =
    content.testimonials[testimonialIdx % content.testimonials.length];

  const handlePrevTestimonial = () => {
    setTestimonialDir(-1);
    setTestimonialIdx(
      (prev) => (prev - 1 + content.testimonials.length) % content.testimonials.length
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialDir(1);
    setTestimonialIdx((prev) => (prev + 1) % content.testimonials.length);
  };

  const handleTestimonialDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    const { x: offsetX } = info.offset;
    const { x: velocityX } = info.velocity;
    const swipedLeft = offsetX < -45 || velocityX < -300;
    const swipedRight = offsetX > 45 || velocityX > 300;

    if (swipedLeft) {
      if (isRtl) handlePrevTestimonial();
      else handleNextTestimonial();
    } else if (swipedRight) {
      if (isRtl) handleNextTestimonial();
      else handlePrevTestimonial();
    }
  };

  const openBooking = (defaultService?: string, defaultDoctor?: string) => {
    setModal({ type: 'book', defaultService, defaultDoctor });
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Dedicated Mobile Layout (< 768px) — unmounted on desktop to halve DOM & animation overhead */}
      {viewportMode !== 'desktop' && (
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
      )}

      {/* Tablet & Desktop Layout (>= 768px) — unmounted on mobile to halve DOM & animation overhead */}
      {viewportMode !== 'mobile' && (
      <div className="hidden md:block w-full bg-white">
        {/* ═══════════════════════════════════════════════════
            SECTION 1: ALWAYS-FIXED HEADER (HAMBURGER ON PORTRAIT TABLET, FULL NAV ON DESKTOP)
        ═══════════════════════════════════════════════════ */}
        <header className="fixed top-0 inset-x-0 z-50 w-full bg-white/97 border-b border-[#DCE4EE] shadow-[0_1px_12px_rgba(14,37,63,0.05)]">
          <div className="w-full px-5 lg:px-[4%] h-[76px] lg:h-[84px] flex items-center justify-between gap-3 lg:gap-4">
            <a
              href="#top"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E253F] rounded-xl"
            >
              <BrandMark name={content.brandName} subtitle={content.brandSub} />
            </a>

            <nav
              aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
              className="hidden lg:flex items-center gap-[clamp(10px,2vw,40px)]"
            >
              {content.headerNav.map((link) => (
                <a
                  key={link.section}
                  href={`#${link.section}`}
                  onClick={() => setActiveKey(`nav-${link.section}`)}
                  className={`px-2 xl:px-3 py-1 rounded-full border text-[clamp(15.5px,1.24vw,19px)] font-semibold text-[#1E2E42] hover:text-[#0E253F] transition-all whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-2 decoration-[#0E253F]/40 ${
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
                aria-label={isRtl ? 'تغيير اللغة' : 'Switch language'}
                className="inline-flex items-center gap-1.5 lg:gap-2 px-3.5 lg:px-4 py-2 lg:py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[15px] lg:text-[clamp(15.5px,1.18vw,17px)] font-semibold hover:bg-[#EEF3F9] transition-colors whitespace-nowrap cursor-pointer"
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
                className={`inline-flex items-center gap-1.5 lg:gap-2 px-4 lg:px-[clamp(18px,1.8vw,28px)] py-2 lg:py-2.5 rounded-full bg-[#0E253F] text-white text-[15px] lg:text-[clamp(15.5px,1.22vw,18px)] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeKey === 'book-header' ? 'neon-active' : ''
                }`}
              >
                {isRtl ? 'احجز' : 'Book'}
                <ArrowRight className="w-4 h-4 lg:w-4.5 lg:h-4.5 rtl:rotate-180" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={() => setTabletMenuOpen((prev) => !prev)}
                aria-label={
                  tabletMenuOpen
                    ? isRtl
                      ? 'إغلاق قائمة التنقل'
                      : 'Close navigation menu'
                    : isRtl
                      ? 'فتح قائمة التنقل'
                      : 'Open navigation menu'
                }
                aria-expanded={tabletMenuOpen}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-[#DCE4EE] text-[#0E253F] hover:bg-[#EEF3F9] transition-colors cursor-pointer shrink-0"
              >
                {tabletMenuOpen ? (
                  <X className="w-5.5 h-5.5" strokeWidth={2} />
                ) : (
                  <Menu className="w-5.5 h-5.5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {tabletMenuOpen && (
              <motion.nav
                aria-label={isRtl ? 'قائمة التنقل' : 'Tablet navigation'}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden overflow-hidden border-t border-[#DCE4EE] bg-white shadow-lg"
              >
                <div className="flex flex-col px-6 py-4 space-y-1">
                  {content.footerNav.map((item) => (
                    <a
                      key={item.section}
                      href={`#${item.section}`}
                      onClick={() => {
                        setActiveKey(`nav-${item.section}`);
                        setTabletMenuOpen(false);
                      }}
                      className={`py-3 px-4 rounded-xl border text-[18px] font-semibold text-[#0E253F] hover:bg-[#EEF3F9] transition-all ${
                        activeKey === `nav-${item.section}`
                          ? 'neon-active bg-[#F7FAFD]'
                          : 'border-transparent'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveKey('book-tablet-menu');
                      setTabletMenuOpen(false);
                      openBooking();
                    }}
                    className={`mt-3 w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#0E253F] text-white text-[17px] font-semibold border border-transparent neon-book-pulse cursor-pointer ${
                      activeKey === 'book-tablet-menu' ? 'neon-active' : ''
                    }`}
                  >
                    {content.bookBtn}
                    <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                  </button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <div className="w-full overflow-x-clip bg-white">
          <div className="w-full bg-white text-[#0E253F]">
          <main id="top" className="pt-[76px] lg:pt-[84px]">
            {/* ═══════════════════════════════════════════════════
                SECTION 2: HERO (ALWAYS 50 / 50 + CINEMATIC PORTRAIT)
            ═══════════════════════════════════════════════════ */}
            <section className="relative w-full bg-gradient-to-br from-white via-[#F8FBFE] to-[#EDF3FA] border-b border-[#E5EDF6] overflow-hidden">
              <div className="w-full grid grid-cols-[50%_50%] items-stretch lg:min-h-[clamp(540px,45vw,680px)]">
                {/* Start Column — Clean Copy Column Completely Separate From Portrait */}
                <div className="relative z-10 flex flex-col justify-center ps-[4.5%] lg:ps-[6.5%] pe-2 lg:pe-6 py-[clamp(28px,3.8vw,74px)] min-w-0">
                  <div className="mb-3.5 lg:mb-5">
                    <span className="inline-flex items-center px-4 lg:px-6 py-1.5 lg:py-2 rounded-full bg-[#E8F0F9] text-[#0E253F] text-[clamp(14.5px,1.25vw,18.5px)] font-semibold tracking-wide rtl:tracking-normal whitespace-nowrap">
                      {content.heroBadge}
                    </span>
                  </div>

                  <h1 className="font-serif text-[clamp(34px,4.8vw,78px)] font-medium text-[#0E253F] leading-[1.06] lg:leading-[1.04] tracking-[-0.025em]">
                    <span className="block">{content.heroLinesDesktop[0]}</span>
                    <span className="block">{content.heroLinesDesktop[1]}</span>
                  </h1>

                  <p className="mt-3.5 lg:mt-6 text-[clamp(16.5px,1.52vw,24px)] leading-[1.52] font-medium text-[#1E2E42] max-w-[540px]">
                    {content.heroSub}
                  </p>

                  <div className="mt-5 lg:mt-8 flex flex-wrap lg:flex-nowrap items-center gap-3 lg:gap-6">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('book-hero');
                        openBooking();
                      }}
                      className={`inline-flex items-center gap-2 lg:gap-3 px-[clamp(18px,2.2vw,34px)] py-[clamp(11px,1.15vw,18px)] rounded-full bg-[#0E253F] text-white text-[clamp(15px,1.25vw,19.5px)] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeKey === 'book-hero' ? 'neon-active' : ''
                      }`}
                    >
                      {content.bookBtn}
                      <ArrowRight className="w-4.5 h-4.5 lg:w-5 lg:h-5 rtl:rotate-180" strokeWidth={2.1} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('hero-video');
                        setModal({ type: 'video' });
                      }}
                      className={`inline-flex items-center gap-2 lg:gap-3 pe-3 lg:pe-4 ps-1 py-1 rounded-full border text-[clamp(15px,1.25vw,19.5px)] font-semibold text-[#0E253F] hover:text-[#173558] transition-all whitespace-nowrap shrink-0 cursor-pointer group ${
                        activeKey === 'hero-video'
                          ? 'neon-active bg-white'
                          : 'border-transparent'
                      }`}
                    >
                      <span className="flex items-center justify-center w-9.5 h-9.5 lg:w-12 lg:h-12 rounded-full border-2 border-[#0E253F] bg-white/90 text-[#0E253F] group-hover:bg-[#EEF3F9] transition-colors shrink-0">
                        <Play className="w-4 h-4 lg:w-5 lg:h-5 ms-0.5 fill-[#0E253F]" strokeWidth={1.6} />
                      </span>
                      {content.watchVideo}
                    </button>
                  </div>

                  <div className="mt-6 lg:mt-11 flex flex-wrap lg:flex-nowrap items-center gap-x-[clamp(16px,2.2vw,42px)] gap-y-3.5">
                    {content.stats.map((stat) => (
                      <div key={stat.id} className="flex items-center gap-2.5 lg:gap-3 shrink-0">
                        <span className="flex items-center justify-center text-[#0E253F] shrink-0">
                          {stat.id === 'experience' && (
                            <ShieldCheck className="w-[clamp(24px,2.3vw,38px)] h-[clamp(24px,2.3vw,38px)]" strokeWidth={1.75} />
                          )}
                          {stat.id === 'patients' && (
                            <Users className="w-[clamp(24px,2.3vw,38px)] h-[clamp(24px,2.3vw,38px)]" strokeWidth={1.75} />
                          )}
                          {stat.id === 'rating' && (
                            <Star className="w-[clamp(24px,2.3vw,38px)] h-[clamp(24px,2.3vw,38px)]" strokeWidth={1.75} />
                          )}
                        </span>
                        <div className="flex flex-col leading-tight">
                          <span className="text-[clamp(18px,1.85vw,29px)] font-bold text-[#0E253F] tabular-nums whitespace-nowrap">
                            {stat.value}
                          </span>
                          <span className="text-[clamp(13.5px,1.15vw,17px)] font-semibold text-[#1E2E42] whitespace-nowrap mt-0.5">
                            {stat.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* End Column — Full-Height Portrait With Zero Overlap; Desktop Framing Preserved on lg+ */}
                <div className="relative self-stretch h-full min-h-[420px] lg:min-h-[540px] w-full overflow-hidden">
                  <Image
                    src={CLINIC_IMAGES.heroDesktop}
                    alt={content.brandName}
                    fill
                    priority
                    quality={82}
                    sizes="(max-width: 1280px) 52vw, 820px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-[75%_10%] lg:object-[96%_10%] rtl:scale-x-[-1]"
                  />
                  {/* Smooth multi-stop atmospheric seam gradient blending portrait into hero background */}
                  <div
                    className="pointer-events-none absolute inset-y-0 start-0 w-[10%] lg:w-[26%] bg-gradient-to-r from-[#F6FAFE] via-[#F6FAFE]/68 via-[38%] to-transparent rtl:bg-gradient-to-l"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-10 lg:h-14 bg-gradient-to-t from-[#F2F7FC]/35 lg:from-[#F2F7FC]/75 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 3: OUR SERVICES (5 EQUAL CARDS)
            ═══════════════════════════════════════════════════ */}
            <section id="services" className="cv-auto w-full bg-white px-[3%] lg:px-[4%] py-[clamp(40px,4.8vw,74px)] scroll-mt-[76px] lg:scroll-mt-[84px]">
              <div className="text-center mb-[clamp(24px,2.8vw,44px)]">
                <LinedKicker>{content.servicesKicker}</LinedKicker>
                <h2 className="mt-2.5 font-serif text-[clamp(28px,3.2vw,48px)] font-medium text-[#0E253F] leading-[1.15]">
                  {content.servicesHeading}
                </h2>
              </div>

              <div className="grid grid-cols-5 gap-[1.5%] lg:gap-[2%] items-stretch">
                {content.services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setActiveKey(`service-${service.id}`);
                      setModal({ type: 'service', service });
                    }}
                    className={`group flex flex-col items-center justify-between text-center rounded-2xl bg-[#EEF3F9] border hover:bg-[#E4EDF7] transition-all px-[5%] lg:px-[8%] xl:px-[10%] py-[clamp(18px,2.4vw,38px)] min-h-[clamp(168px,17vw,258px)] cursor-pointer min-w-0 ${
                      activeKey === `service-${service.id}`
                        ? 'neon-active bg-white'
                        : 'border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <ServiceIcon type={service.icon} />
                    </div>

                    <span className="mt-3.5 lg:mt-5 text-[clamp(14.5px,1.42vw,22px)] font-semibold text-[#0E253F] leading-[1.3]">
                      {service.lines.map((line) => (
                        <span key={line} className="block xl:whitespace-nowrap">
                          {line}
                        </span>
                      ))}
                    </span>

                    <span
                      className={`mt-3.5 lg:mt-5 inline-flex items-center justify-center w-8.5 h-8.5 lg:w-10 lg:h-10 rounded-full border shadow-xs transition-all duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 shrink-0 ${
                        activeKey === `service-${service.id}`
                          ? 'bg-[#0E253F] border-[#2f96ff] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#0E253F] group-hover:bg-[#0E253F] group-hover:border-[#0E253F] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 rtl:rotate-180" strokeWidth={2.1} />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 4: ABOUT SMILEAURA (53.2 / 46.8 SPLIT)
            ═══════════════════════════════════════════════════ */}
            <section id="about" className="cv-auto w-full bg-white py-[clamp(16px,2vw,32px)] scroll-mt-[76px] lg:scroll-mt-[84px]">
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

                <div className="ps-[5.5%] pe-[4.5%] lg:ps-[9%] lg:pe-[8.5%] py-4 lg:py-8 flex flex-col justify-center min-w-0">
                  <LinedKicker align="start">{content.aboutKicker}</LinedKicker>
                  <h2 className="mt-2.5 lg:mt-3 font-serif text-[clamp(26px,3.4vw,52px)] font-medium text-[#0E253F] leading-[1.12]">
                    <span className="block">{content.aboutHeading[0]}</span>
                    <span className="block">{content.aboutHeading[1]}</span>
                  </h2>
                  <p className="mt-3.5 lg:mt-5 text-[clamp(16px,1.42vw,22px)] leading-[1.56] font-medium text-[#1E2E42] max-w-[520px]">
                    {content.aboutBody}
                  </p>
                  <div className="mt-5 lg:mt-7">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('about-learn');
                        setModal({ type: 'about' });
                      }}
                      className={`inline-flex items-center gap-2.5 lg:gap-3 px-[clamp(20px,2.2vw,34px)] py-[clamp(11px,1vw,16px)] rounded-full bg-[#0E253F] text-white text-[clamp(15.5px,1.25vw,19px)] font-semibold border hover:bg-[#173558] transition-all whitespace-nowrap cursor-pointer ${
                        activeKey === 'about-learn'
                          ? 'neon-active'
                          : 'border-transparent'
                      }`}
                    >
                      {content.learnMore}
                      <ArrowRight className="w-4.5 h-4.5 lg:w-5 lg:h-5 rtl:rotate-180" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 5: OUR SPECIALISTS (4 CLICKABLE CARDS)
            ═══════════════════════════════════════════════════ */}
            <section id="specialists" className="cv-auto w-full bg-white px-[3%] lg:px-[4%] py-[clamp(40px,4.8vw,74px)] scroll-mt-[76px] lg:scroll-mt-[84px]">
              <div className="text-center mb-[clamp(24px,2.8vw,42px)]">
                <LinedKicker>{content.specialistsKicker}</LinedKicker>
                <p className="mt-2 text-[clamp(17px,1.45vw,22px)] font-medium text-[#1E2E42]">
                  {content.specialistsSub}
                </p>
              </div>

              <div className="grid grid-cols-4 gap-[1.6%] lg:gap-[2.2%] items-stretch">
                {visibleSpecialists.map((doctor) => (
                  <button
                    key={doctor.id}
                    type="button"
                    onClick={() => {
                      setActiveKey(`doctor-${doctor.id}`);
                      setModal({ type: 'doctor', doctor });
                    }}
                    className={`group flex flex-col text-center rounded-2xl bg-[#EEF3F9] border hover:border-[#0E253F]/40 hover:bg-[#E4EDF7] transition-all overflow-hidden cursor-pointer min-w-0 ${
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
                        sizes="(max-width: 1280px) 24vw, 360px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="w-full px-2.5 lg:px-4 py-[clamp(14px,1.6vw,26px)] text-center flex flex-col items-center justify-center flex-1 min-w-0">
                      <h3 className="text-[clamp(15.5px,1.5vw,23px)] font-bold text-[#0E253F] leading-snug xl:whitespace-nowrap">
                        {doctor.name}
                      </h3>
                      <p className="mt-1 text-[clamp(14px,1.25vw,19px)] font-medium text-[#1E2E42] leading-snug xl:whitespace-nowrap">
                        {doctor.role}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {content.specialists.length > 4 && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllSpecialists((prev) => !prev)}
                    aria-expanded={showAllSpecialists}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[16.5px] font-semibold hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors cursor-pointer"
                  >
                    <span>
                      {showAllSpecialists
                        ? isRtl
                          ? 'عرض أقل'
                          : 'Show Less'
                        : isRtl
                          ? `عرض المزيد (${hiddenSpecialistsCount})`
                          : `Show More (${hiddenSpecialistsCount})`}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        showAllSpecialists ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              )}
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 6: REAL RESULTS — 5 SWIPEABLE CASES
            ═══════════════════════════════════════════════════ */}
            <section id="results" className="cv-auto w-full bg-white px-[3%] lg:px-[4%] py-[clamp(12px,1.6vw,24px)] pb-[clamp(40px,4.4vw,68px)] scroll-mt-[76px] lg:scroll-mt-[84px]">
              <div className="w-full rounded-2xl overflow-hidden bg-[#EEF3F9] border border-[#DCE4EE]/80 grid grid-cols-[40%_60%] items-stretch min-h-[clamp(300px,28vw,420px)]">
                <div className="flex flex-col justify-center px-[5%] lg:px-[8%] py-6 lg:py-10 min-w-0">
                  <LinedKicker align="start">{content.resultsKicker}</LinedKicker>
                  <h2 className="mt-2.5 lg:mt-3 font-serif text-[clamp(24px,3.2vw,48px)] font-medium text-[#0E253F] leading-[1.12]">
                    {content.resultsHeading}
                  </h2>
                  <p className="mt-2.5 lg:mt-3.5 text-[clamp(16px,1.4vw,22px)] leading-[1.52] font-medium text-[#1E2E42] max-w-[390px]">
                    {content.resultsSub}
                  </p>
                  <div className="mt-5 lg:mt-7">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKey('results-btn');
                        setModal({ type: 'results' });
                      }}
                      className={`inline-flex items-center gap-2 lg:gap-3 px-[clamp(18px,2vw,30px)] py-[clamp(11px,1vw,15px)] rounded-full bg-[#0E253F] text-white text-[clamp(15px,1.2vw,18.5px)] font-semibold border hover:bg-[#173558] transition-all whitespace-nowrap cursor-pointer ${
                        activeKey === 'results-btn'
                          ? 'neon-active'
                          : 'border-transparent'
                      }`}
                    >
                      {content.viewResultsBtn}
                      <ArrowRight className="w-4.5 h-4.5 lg:w-5 lg:h-5 rtl:rotate-180" strokeWidth={2} />
                    </button>
                  </div>
                </div>

                <div className="w-full h-full min-w-0 border-s border-[#DCE4EE]">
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
                SECTION 8: TESTIMONIALS (72% CENTERED CARD)
            ═══════════════════════════════════════════════════ */}
            <section className="cv-auto w-full bg-[#F6F9FC] border-t border-[#E5ECF4] px-[3%] lg:px-[4%] py-[clamp(40px,4.8vw,74px)]">
              <div className="text-center mb-[clamp(22px,2.4vw,38px)]">
                <LinedKicker>{content.testimonialsKicker}</LinedKicker>
                <p className="mt-2 text-[clamp(17px,1.45vw,22px)] font-medium text-[#1E2E42]">
                  {content.testimonialsSub}
                </p>
              </div>

              <div className="w-full grid grid-cols-[auto_minmax(0,1fr)_auto] lg:grid-cols-[auto_minmax(0,72%)_auto] items-center justify-between gap-3.5 lg:gap-6">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label={isRtl ? 'التقييم السابق' : 'Previous testimonial'}
                  className="flex items-center justify-center w-[clamp(44px,4.2vw,62px)] h-[clamp(44px,4.2vw,62px)] rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-5.5 h-5.5 lg:w-6 lg:h-6 rtl:rotate-180" strokeWidth={1.7} />
                </button>

                <div className="w-full min-w-0 rounded-2xl border border-[#CBD5E1] bg-white px-[4%] lg:px-[5%] py-[clamp(20px,2.4vw,36px)] min-h-[176px] lg:min-h-[190px] flex items-center overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing">
                  <AnimatePresence mode="wait" custom={{ dir: testimonialDir, isRtl }}>
                    <motion.div
                      key={activeTestimonial.id}
                      custom={{ dir: testimonialDir, isRtl }}
                      variants={{
                        enter: (c: { dir: 1 | -1; isRtl: boolean }) => ({
                          opacity: 0,
                          x: c.dir * (c.isRtl ? -32 : 32),
                        }),
                        center: { opacity: 1, x: 0 },
                        exit: (c: { dir: 1 | -1; isRtl: boolean }) => ({
                          opacity: 0,
                          x: c.dir * (c.isRtl ? 32 : -32),
                        }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      dragMomentum={false}
                      dragDirectionLock
                      onDragEnd={handleTestimonialDragEnd}
                      className="w-full grid grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[24%_76%] items-center gap-5 lg:gap-[4%] touch-pan-y"
                    >
                      <div className="flex justify-center">
                        {activeTestimonial.id === 'sarah-m' ? (
                          <div className="relative w-[clamp(88px,9.8vw,148px)] aspect-square rounded-full overflow-hidden border-2 border-[#DCE4EE] bg-[#EEF3F9] shrink-0 shadow-sm">
                            <Image
                              src={CLINIC_IMAGES.patientSarah}
                              alt={activeTestimonial.author}
                              fill
                              quality={78}
                              sizes="160px"
                              referrerPolicy="no-referrer"
                              draggable={false}
                              className="object-cover object-[74%_24%] scale-[1.55] pointer-events-none"
                            />
                          </div>
                        ) : (
                          <MonogramPortrait
                            name={activeTestimonial.author}
                            variant="avatar"
                            className="w-[clamp(88px,9.8vw,148px)] aspect-square shrink-0"
                          />
                        )}
                      </div>

                      <div className="pe-2 min-w-0">
                        <div
                          className="flex items-center gap-1.5 mb-2.5 lg:mb-3"
                          aria-label={
                            isRtl
                              ? `${activeTestimonial.rating} من 5 نجوم`
                              : `${activeTestimonial.rating} out of 5 stars`
                          }
                        >
                          {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-[clamp(18px,1.8vw,27px)] h-[clamp(18px,1.8vw,27px)] text-[#C8962E] fill-[#C8962E]"
                              strokeWidth={1.5}
                            />
                          ))}
                        </div>
                        <blockquote className="text-[clamp(18px,1.65vw,25px)] font-medium text-[#0E253F] leading-[1.48]">
                          {activeTestimonial.quote}
                        </blockquote>
                        <p className="mt-3 text-[clamp(16px,1.35vw,20px)] font-bold text-[#0E253F]">
                          {activeTestimonial.author}{' '}
                          <span className="font-medium text-[#1E2E42]">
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
                  aria-label={isRtl ? 'التقييم التالي' : 'Next testimonial'}
                  className="flex items-center justify-center w-[clamp(44px,4.2vw,62px)] h-[clamp(44px,4.2vw,62px)] rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-5.5 h-5.5 lg:w-6 lg:h-6 rtl:rotate-180" strokeWidth={1.7} />
                </button>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 9: STANDALONE FAQ SECTION
            ═══════════════════════════════════════════════════ */}
            <section
              id="faq"
              className="cv-auto w-full bg-white border-t border-[#E5ECF4] px-[4%] py-[clamp(48px,5vw,78px)] scroll-mt-[76px] lg:scroll-mt-[84px]"
            >
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-[clamp(26px,2.8vw,40px)]">
                  <LinedKicker align="center">{content.faqKicker}</LinedKicker>
                  <p className="mt-2.5 text-[clamp(17px,1.45vw,22px)] font-medium text-[#1E2E42]">
                    {content.faqSub}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {visibleFaqs.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl border bg-white overflow-hidden transition-all shadow-[0_2px_10px_rgba(14,37,63,0.03)] ${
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
                          className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-start text-[clamp(17.5px,1.42vw,21px)] font-semibold text-[#0E253F] hover:bg-[#F7FAFD] transition-colors cursor-pointer"
                        >
                          <span>{item.question}</span>
                          <span className="shrink-0 text-[#0E253F]">
                            {isOpen ? (
                              <Minus className="w-5.5 h-5.5" strokeWidth={2.3} />
                            ) : (
                              <Plus className="w-5.5 h-5.5" strokeWidth={2.3} />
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
                              <p className="px-6 pb-5 pt-3 text-[clamp(16px,1.25vw,18.5px)] font-medium leading-[1.64] text-[#1E2E42] border-t border-[#E8EEF5]">
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {content.faqs.length > 5 && (
                  <div className="mt-7 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllFaqs((prev) => !prev)}
                      aria-expanded={showAllFaqs}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[16.5px] font-semibold hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors cursor-pointer"
                    >
                      <span>
                        {showAllFaqs
                          ? isRtl
                            ? 'عرض أقل'
                            : 'Show Less'
                          : isRtl
                            ? `عرض المزيد (${hiddenFaqsCount})`
                            : `Show More (${hiddenFaqsCount})`}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          showAllFaqs ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 10: STANDALONE VISIT OUR CLINIC + MAP
            ═══════════════════════════════════════════════════ */}
            <section
              id="contact"
              className="cv-auto w-full bg-[#F6F9FC] border-t border-[#E5ECF4] px-[4%] py-[clamp(48px,5vw,76px)] scroll-mt-[76px] lg:scroll-mt-[84px]"
            >
              <div className="max-w-5xl mx-auto flex flex-col">
                <div className="text-center mb-6">
                  <LinedKicker align="center">{content.contactKicker}</LinedKicker>
                  <p className="mt-2.5 text-[clamp(17px,1.4vw,21px)] font-medium text-[#1E2E42]">
                    {content.contactSub}
                  </p>
                </div>

                {/* Clear Centered Horizontal Contact Strip */}
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-6">
                  <div className="flex items-center gap-2.5">
                    <MapPin
                      className="w-5.5 h-5.5 text-[#0E253F] shrink-0"
                      strokeWidth={2}
                    />
                    <span className="text-[clamp(16px,1.25vw,18.5px)] font-semibold text-[#0E253F]">
                      {content.address}
                    </span>
                  </div>
                  <a
                    href={`tel:${content.phone.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="flex items-center gap-2 text-[clamp(16px,1.25vw,18.5px)] font-semibold text-[#0E253F] hover:text-[#173558] tabular-nums whitespace-nowrap"
                  >
                    <Phone
                      className="w-5.5 h-5.5 text-[#0E253F] shrink-0"
                      strokeWidth={2}
                    />
                    {content.phone}
                  </a>
                  <a
                    href={`mailto:${content.email}`}
                    dir="ltr"
                    className="flex items-center gap-2 text-[clamp(16px,1.25vw,18.5px)] font-semibold text-[#0E253F] hover:text-[#173558] whitespace-nowrap"
                  >
                    <Mail
                      className="w-5.5 h-5.5 text-[#0E253F] shrink-0"
                      strokeWidth={2}
                    />
                    {content.email}
                  </a>
                </div>

                <InteractiveClinicMap
                  label={content.mapFrameLabel}
                  address={content.address}
                />

                <MapActionButtons content={content} />
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════
                SECTION 11: FULL-WIDTH DARK NAVY CTA BANNER
            ═══════════════════════════════════════════════════ */}
            <section className="w-full bg-[#0E253F] text-white px-[3%] lg:px-[4%] py-[clamp(24px,2.8vw,40px)] flex items-center justify-between gap-5 lg:gap-8">
              <div className="flex items-center gap-4 lg:gap-5 min-w-0">
                <span
                  className="flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-2xl border-2 border-white/75 text-white shrink-0"
                  aria-hidden="true"
                >
                  <Smile className="w-7 h-7 lg:w-8 lg:h-8" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-serif text-[clamp(23px,2.45vw,38px)] font-medium text-white leading-tight xl:whitespace-nowrap">
                    {content.ctaHeading}
                  </h2>
                  <p className="mt-1 text-[clamp(16px,1.35vw,20px)] font-medium text-white/95 xl:whitespace-nowrap">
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
                className={`inline-flex items-center gap-2.5 lg:gap-3 px-[clamp(20px,2.2vw,34px)] py-[clamp(11px,1vw,16px)] rounded-full bg-white text-[#0E253F] text-[clamp(15.5px,1.25vw,19px)] font-bold border border-transparent neon-book-pulse-dark hover:bg-[#EEF3F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeKey === 'book-banner' ? 'neon-active-dark' : ''
                }`}
              >
                {content.bookBtn}
                <ArrowRight className="w-4.5 h-4.5 lg:w-5 lg:h-5 rtl:rotate-180" strokeWidth={2.2} />
              </button>
            </section>
          </main>

          {/* ═══════════════════════════════════════════════════
              SECTION 12: FOOTER WITH FULL LINKS + LINKTREE
          ═══════════════════════════════════════════════════ */}
          <footer className="w-full bg-white pb-16 border-t border-[#E8EEF5]">
            <div className="w-full px-[4%] py-[clamp(26px,2.6vw,38px)] grid grid-cols-2 xl:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-6 gap-y-5">
              <a href="#top" className="shrink-0 justify-self-start">
                <BrandMark
                  compact
                  name={content.brandName}
                  subtitle={content.brandSub}
                />
              </a>

              <div className="flex items-center gap-3.5 lg:gap-4 shrink-0 justify-self-end xl:order-3">
                {([
                  { key: 'facebook', label: 'Facebook', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL), Icon: Facebook },
                  { key: 'instagram', label: 'Instagram', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL), Icon: Instagram },
                  { key: 'linkedin', label: 'LinkedIn', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL), Icon: Linkedin },
                  { key: 'twitter', label: 'Twitter', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_TWITTER_URL), Icon: Twitter },
                ] as const).map(({ key, label, url, Icon }) => (
                  <a
                    key={key}
                    href={url || '#contact'}
                    target={url ? '_blank' : undefined}
                    rel={url ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="text-[#0E253F] hover:text-[#173558] transition-colors"
                  >
                    <Icon className="w-5.5 h-5.5" strokeWidth={1.8} />
                  </a>
                ))}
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

              <nav
                aria-label={isRtl ? 'روابط التذييل' : 'Footer navigation'}
                className="col-span-2 xl:col-span-1 xl:order-2 flex flex-wrap items-center justify-center gap-x-6 xl:gap-x-[clamp(14px,1.5vw,26px)] gap-y-2.5 pt-4 xl:pt-0 border-t border-[#EDF2F7] xl:border-t-0"
              >
                {content.footerNav.map((link) => (
                  <a
                    key={link.section}
                    href={`#${link.section}`}
                    className="text-[clamp(15px,1.15vw,17px)] font-semibold text-[#1E2E42] hover:text-[#0E253F] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#DCE4EE] px-[4%] py-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-center text-[clamp(15px,1.15vw,17.5px)] font-medium text-[#1E2E42]">
              <span>{content.copyright}</span>
              <span className="text-[#94A3B8]" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => setModal({ type: 'privacy' })}
                className="hover:text-[#0E253F] transition-colors whitespace-nowrap cursor-pointer"
              >
                {content.privacy}
              </button>
              <span className="text-[#94A3B8]" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => setModal({ type: 'terms' })}
                className="hover:text-[#0E253F] transition-colors whitespace-nowrap cursor-pointer"
              >
                {content.terms}
              </button>
            </div>
          </footer>
          </div>
        </div>
      </div>
      )}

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
