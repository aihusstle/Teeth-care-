'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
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
  ChevronDown,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/clinic-data';
import { CLINIC_IMAGES, getSpecialistImage } from '@/lib/clinic-images';
import { LINKTREE_URL, type Lang, type SiteContent } from '@/lib/translations';
import { getSafeExternalUrl } from '@/lib/safe-url';
import { MonogramPortrait } from './MonogramPortrait';
import { ResultsShowcase } from './ResultsShowcase';
import { PricingSlider } from './PricingSlider';
import { GallerySection } from './GallerySection';
import { MapActionButtons } from './MapActionButtons';
import { InteractiveClinicMap } from './InteractiveClinicMap';
import type { ModalState } from './ClinicModals';

interface SmileAuraMobileTemplateProps {
  lang: Lang;
  content: SiteContent;
  onToggleLang: () => void;
  onOpenModal: (modal: ModalState) => void;
  activeKey?: string | null;
  onSelectKey?: (key: string) => void;
}

function MobileServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  const cls = 'w-8.5 h-8.5 text-[#0E253F]';
  switch (type) {
    case 'general':
      return <Stethoscope className={cls} strokeWidth={1.55} />;
    case 'orthodontics':
      return <ScanLine className={cls} strokeWidth={1.55} />;
    case 'whitening':
      return <Sparkles className={cls} strokeWidth={1.55} />;
    case 'implants':
      return <ShieldPlus className={cls} strokeWidth={1.55} />;
    case 'cosmetic':
      return <SmilePlus className={cls} strokeWidth={1.55} />;
    case 'pediatric':
      return <Baby className={cls} strokeWidth={1.55} />;
  }
}

function LinedKicker({ children }: { children: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full max-w-full">
      <span className="h-[1px] w-5 min-[380px]:w-7 bg-[#0E253F]/25 shrink-0" aria-hidden="true" />
      <span className="text-[13px] min-[380px]:text-[14px] font-bold tracking-[0.1em] rtl:tracking-normal text-[#0E253F] uppercase rtl:normal-case text-center leading-snug">
        {children}
      </span>
      <span className="h-[1px] w-5 min-[380px]:w-7 bg-[#0E253F]/25 shrink-0" aria-hidden="true" />
    </div>
  );
}

export function SmileAuraMobileTemplate({
  lang,
  content,
  onToggleLang,
  onOpenModal,
  activeKey = null,
  onSelectKey,
}: SmileAuraMobileTemplateProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialDir, setTestimonialDir] = useState<1 | -1>(1);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [showAllSpecialists, setShowAllSpecialists] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const isRtl = lang === 'ar';
  const visibleSpecialists = showAllSpecialists
    ? content.specialists
    : content.specialists.slice(0, 4);
  const visibleFaqs = showAllFaqs ? content.faqs : content.faqs.slice(0, 5);
  const hiddenFaqsCount = Math.max(0, content.faqs.length - 5);
  const hiddenSpecialistsCount = Math.max(0, content.specialists.length - 4);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeTestimonial =
    content.testimonials[testimonialIdx % content.testimonials.length];

  const handlePrev = () => {
    setTestimonialDir(-1);
    setTestimonialIdx(
      (prev) => (prev - 1 + content.testimonials.length) % content.testimonials.length
    );
  };

  const handleNext = () => {
    setTestimonialDir(1);
    setTestimonialIdx((prev) => (prev + 1) % content.testimonials.length);
  };

  const handleTestimonialDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    const { x: offsetX } = info.offset;
    const { x: velocityX } = info.velocity;
    const swipedLeft = offsetX < -40 || velocityX < -300;
    const swipedRight = offsetX > 40 || velocityX > 300;

    if (swipedLeft) {
      if (isRtl) handlePrev();
      else handleNext();
    } else if (swipedRight) {
      if (isRtl) handleNext();
      else handlePrev();
    }
  };

  return (
    <div className="w-full min-h-screen bg-white text-[#0E253F] overflow-x-clip pb-24">
      {/* ═══════════════════════════════════════════════════
          CLEAN MOBILE HEADER (ALWAYS FIXED OVER HERO TOP)
      ═══════════════════════════════════════════════════ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'bg-white/97 border-b border-[#DCE4EE] shadow-[0_2px_12px_rgba(14,37,63,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-2.5 min-[380px]:px-3.5 sm:px-4 h-[66px] gap-1.5 min-[380px]:gap-2">
          <a href="#m-top" className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
            <span
              className="flex items-center justify-center w-8 h-8 min-[380px]:w-8.5 min-[380px]:h-8.5 sm:w-9 sm:h-9 rounded-xl border-[1.7px] border-[#0E253F]/90 bg-white/60 backdrop-blur-[2px] text-[#0E253F] shrink-0"
              aria-hidden="true"
            >
              <Smile className="w-4.5 h-4.5 min-[380px]:w-5 min-[380px]:h-5 sm:w-5.5 sm:h-5.5" strokeWidth={1.75} />
            </span>
            <span className="flex flex-col leading-[1.08] min-w-0">
              <span className="font-serif text-[16.5px] min-[380px]:text-[18px] sm:text-[20px] font-semibold text-[#0E253F] whitespace-nowrap">
                {content.brandName}
              </span>
              <span className="hidden min-[360px]:block text-[11px] sm:text-[13px] font-medium text-[#1E2E42] whitespace-nowrap">
                {content.brandSub}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-1 min-[380px]:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onSelectKey?.('m-book-header');
                onOpenModal({ type: 'book' });
              }}
              className={`inline-flex items-center justify-center px-2.5 min-[380px]:px-3 py-1.5 rounded-full bg-[#0E253F] text-white text-[12px] min-[380px]:text-[13px] font-semibold border border-transparent neon-book-pulse active:scale-[0.97] transition-transform whitespace-nowrap cursor-pointer ${
                activeKey === 'm-book-header' ? 'neon-active' : ''
              }`}
            >
              {content.switchLabel === 'EN' ? 'احجز' : 'Book'}
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Switch language"
              className="inline-flex items-center gap-1 px-2 min-[380px]:px-2.5 py-1.5 rounded-full border border-[#0E253F]/18 bg-white/90 text-[#0E253F] text-[11.5px] min-[380px]:text-[12.5px] font-semibold whitespace-nowrap cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />
              <span>{content.switchLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex items-center justify-center w-8.5 h-8.5 min-[380px]:w-9 min-[380px]:h-9 rounded-xl text-[#0E253F] hover:bg-[#EEF3F9] transition-colors cursor-pointer shrink-0"
            >
              {menuOpen ? (
                <X className="w-5 h-5 min-[380px]:w-5.5 min-[380px]:h-5.5" strokeWidth={2} />
              ) : (
                <Menu className="w-5 h-5 min-[380px]:w-5.5 min-[380px]:h-5.5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[#DCE4EE] bg-white"
            >
              <div className="flex flex-col px-4 py-4 space-y-1">
                {content.footerNav.map((item) => (
                  <a
                    key={item.section}
                    href={`#m-${item.section}`}
                    onClick={() => {
                      onSelectKey?.(`m-nav-${item.section}`);
                      setMenuOpen(false);
                    }}
                    className={`py-3 px-3 rounded-xl border text-[18px] font-semibold text-[#0E253F] hover:bg-[#EEF3F9] transition-all ${
                      activeKey === `m-nav-${item.section}`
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
                    onSelectKey?.('m-book-menu');
                    setMenuOpen(false);
                    onOpenModal({ type: 'book' });
                  }}
                  className={`mt-3 w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#0E253F] text-white text-[17px] font-semibold border border-transparent neon-book-pulse cursor-pointer ${
                    activeKey === 'm-book-menu' ? 'neon-active' : ''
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

      <main id="m-top">
        {/* ═══════════════════════════════════════════════════
            MOBILE HERO: 100% MATCH TO ATTACHED MOCKUP
        ═══════════════════════════════════════════════════ */}
        <section className="relative w-full bg-white overflow-x-clip">
          {/* Full-Bleed Upper Portrait — Exact Same Woman, Airy Headroom Above Hair */}
          <div className="relative w-full bg-gradient-to-b from-white via-[#F4F7FB] to-[#EEF3F8] pt-[58px] overflow-hidden">
            <div className="relative w-full min-w-full h-[clamp(300px,82vw,420px)] overflow-hidden">
              <Image
                src={CLINIC_IMAGES.heroMobile}
                alt={content.brandName}
                fill
                priority
                quality={82}
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-cover object-[96%_0%] rtl:scale-x-[-1]"
              />

              {/* Seamless top feather dissolving photo edge into airy header mist */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F4F7FB] via-[#F4F7FB]/55 to-transparent"
                aria-hidden="true"
              />

              {/* Generous soft white fade blending chest/shoulders cleanly into white copy area */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[138px] bg-gradient-to-t from-white via-white/94 via-[32%] to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Atmospheric top mist behind transparent mobile header */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[82px] bg-gradient-to-b from-white/92 via-white/55 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Hero Copy Zone nestled cleanly on the soft bottom fade into pure white */}
          <div className="relative z-10 -mt-[70px] px-4 pb-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/94 border border-[#DCE4EE] shadow-[0_2px_10px_rgba(14,37,63,0.06)] text-[#0E253F] text-[14px] font-semibold">
              <span
                className="w-2 h-2 rounded-full bg-[#2F4766] shrink-0"
                aria-hidden="true"
              />
              {content.heroBadge}
            </span>

            <h1 className="mt-3 font-serif text-[clamp(39px,10.8vw,48px)] leading-[1.04] font-semibold text-[#0E253F] tracking-[-0.025em]">
              <span className="block">{content.heroLinesDesktop[0]}</span>
              <span className="block">{content.heroLinesDesktop[1]}</span>
            </h1>

            <p className="mt-3 text-[16.5px] leading-[1.48] font-normal text-[#2D4057] max-w-[38ch]">
              {content.heroSub}
            </p>

            {/* Stacked vertically on mobile: Watch Video below Book Appointment to avoid crowding */}
            <div className="mt-5 flex flex-col gap-2.5 w-full">
              <button
                type="button"
                onClick={() => {
                  onSelectKey?.('m-book-hero');
                  onOpenModal({ type: 'book' });
                }}
                className={`w-full inline-flex items-center justify-center gap-2 h-[50px] px-5 rounded-full bg-[#0E253F] text-white text-[15.5px] font-semibold border border-transparent neon-book-pulse active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer ${
                  activeKey === 'm-book-hero' ? 'neon-active' : ''
                }`}
              >
                <span>{content.bookBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectKey?.('m-hero-video');
                  onOpenModal({ type: 'video' });
                }}
                className={`w-full inline-flex items-center justify-center gap-2 h-[50px] px-5 rounded-full bg-white border-[1.5px] text-[#0E253F] text-[15.5px] font-semibold active:bg-[#F2F6FA] transition-all whitespace-nowrap cursor-pointer ${
                  activeKey === 'm-hero-video'
                    ? 'neon-active'
                    : 'border-[#9EB2C8]'
                }`}
              >
                <span className="flex items-center justify-center w-5.5 h-5.5 rounded-full border-[1.6px] border-[#0E253F] text-[#0E253F] shrink-0">
                  <Play className="w-2.5 h-2.5 ms-0.5 fill-[#0E253F]" />
                </span>
                <span>{content.watchVideo}</span>
              </button>
            </div>
          </div>

          {/* 3-Column Horizontal Trust Stats Bar (Vertical on narrow phones, row on >= 430px) */}
          <div className="mx-4 border-t border-[#E4ECF4]" aria-hidden="true" />
          <div className="grid grid-cols-3 border-b border-[#DCE4EE] bg-white divide-x rtl:divide-x-reverse divide-[#E2E8F0] px-1 py-4.5">
            {content.stats.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col min-[430px]:flex-row items-center justify-center gap-1 min-[430px]:gap-2 px-1.5 text-center min-[430px]:text-start"
              >
                <span className="text-[#4F647E] shrink-0">
                  {stat.id === 'experience' && (
                    <ShieldCheck className="w-5.5 h-5.5 min-[430px]:w-6 min-[430px]:h-6" strokeWidth={1.65} />
                  )}
                  {stat.id === 'patients' && (
                    <Users className="w-5.5 h-5.5 min-[430px]:w-6 min-[430px]:h-6" strokeWidth={1.65} />
                  )}
                  {stat.id === 'rating' && (
                    <Star className="w-5.5 h-5.5 min-[430px]:w-6 min-[430px]:h-6" strokeWidth={1.65} />
                  )}
                </span>
                <div className="flex flex-col min-w-0 leading-tight">
                  <span className="text-[16px] min-[430px]:text-[17px] font-bold text-[#0E253F] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 text-[11.5px] min-[430px]:text-[12px] font-medium text-[#3F536B] leading-snug">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE SERVICES (EXACT 2×3 GRID)
        ═══════════════════════════════════════════════════ */}
        <section id="m-services" className="cv-auto w-full bg-white px-4 py-12 scroll-mt-[66px]">
          <div className="text-center mb-7">
            <LinedKicker>{content.servicesKicker}</LinedKicker>
            <h2 className="mt-2.5 font-serif text-[clamp(26px,7.5vw,32px)] font-semibold text-[#0E253F] leading-[1.16] text-balance">
              {content.servicesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5 items-stretch">
            {content.mobileServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  onSelectKey?.(`m-service-${service.id}`);
                  onOpenModal({ type: 'service', service });
                }}
                className={`group flex flex-col items-center justify-between text-center rounded-xl bg-[#EEF3F9] border px-2.5 py-3.5 min-h-[132px] active:bg-[#E2EAF4] transition-all cursor-pointer ${
                  activeKey === `m-service-${service.id}`
                    ? 'neon-active bg-white'
                    : 'border-[#DCE4EE]/80'
                }`}
              >
                <div className="mb-1.5">
                  <MobileServiceIcon type={service.icon} />
                </div>
                <span className="text-[14.5px] font-semibold text-[#0E253F] leading-[1.28]">
                  {service.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
                <span
                  className={`mt-2.5 inline-flex items-center justify-center w-7.5 h-7.5 rounded-full border shadow-xs transition-all duration-200 ${
                    activeKey === `m-service-${service.id}`
                      ? 'bg-[#0E253F] border-[#2f96ff] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#0E253F]'
                  }`}
                >
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2.1} />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => {
                onSelectKey?.('m-explore-services');
                onOpenModal({ type: 'service', service: content.mobileServices[0] });
              }}
              className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E253F] text-white text-[16px] font-semibold border whitespace-nowrap cursor-pointer transition-all ${
                activeKey === 'm-explore-services'
                  ? 'neon-active'
                  : 'border-transparent'
              }`}
            >
              {content.exploreServices}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE ABOUT
        ═══════════════════════════════════════════════════ */}
        <section id="m-about" className="cv-auto w-full bg-white px-4 py-10 border-t border-[#E8EEF5] scroll-mt-[66px]">
          <div className="text-center">
            <LinedKicker>{content.aboutKicker}</LinedKicker>
            <h2 className="mt-2.5 font-serif text-[clamp(26px,7.5vw,32px)] font-semibold text-[#0E253F] leading-[1.16]">
              <span className="block">{content.aboutHeading[0]}</span>
              <span className="block">{content.aboutHeading[1]}</span>
            </h2>
          </div>

          <div className="relative mt-6 w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCE4EE] bg-[#EEF3F9]">
            <Image
              src={CLINIC_IMAGES.clinicInterior}
              alt={content.aboutHeading.join(' ')}
              fill
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
          </div>

          <p className="mt-5 text-center text-[17px] font-medium leading-[1.58] text-[#1E2E42] px-1">
            {content.aboutBody}
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => {
                onSelectKey?.('m-about-learn');
                onOpenModal({ type: 'about' });
              }}
              className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E253F] text-white text-[16px] font-semibold border whitespace-nowrap cursor-pointer transition-all ${
                activeKey === 'm-about-learn'
                  ? 'neon-active'
                  : 'border-transparent'
              }`}
            >
              {content.learnMore}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE SPECIALISTS (EXACT 2×2 GRID — CLICKABLE)
        ═══════════════════════════════════════════════════ */}
        <section id="m-specialists" className="cv-auto w-full bg-white px-4 py-10 scroll-mt-[66px]">
          <div className="text-center mb-6">
            <LinedKicker>{content.specialistsKicker}</LinedKicker>
            <p className="mt-2 text-[17px] font-semibold text-[#0E253F]">
              {content.specialistsSub}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 items-stretch max-w-[600px] mx-auto">
            {visibleSpecialists.map((doctor) => (
              <button
                key={doctor.id}
                type="button"
                onClick={() => {
                  onSelectKey?.(`m-doctor-${doctor.id}`);
                  onOpenModal({ type: 'doctor', doctor });
                }}
                className={`group flex flex-col text-center rounded-xl bg-[#EEF3F9] border hover:border-[#0E253F]/40 overflow-hidden cursor-pointer transition-all ${
                  activeKey === `m-doctor-${doctor.id}`
                    ? 'neon-active bg-white'
                    : 'border-[#DCE4EE]/80'
                }`}
              >
                <div className="relative w-full aspect-[1/0.86] border-b border-[#DCE4EE] bg-[#EEF3F9] overflow-hidden">
                  <Image
                    src={getSpecialistImage(doctor.id)}
                    alt={doctor.name}
                    fill
                    quality={78}
                    sizes="(max-width: 768px) 44vw, 220px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
                <div className="w-full flex-1 flex flex-col items-center justify-between px-2 py-2.5 text-center">
                  <div>
                    <h3 className="text-[14px] font-bold text-[#0E253F] leading-snug">
                      {doctor.name}
                    </h3>
                    <p className="mt-0.5 text-[12px] font-medium text-[#1E2E42] leading-snug">
                      {doctor.role}
                    </p>
                  </div>
                  <span
                    className={`mt-2 inline-flex items-center justify-center w-7.5 h-7.5 rounded-full border shadow-xs transition-all duration-200 ${
                      activeKey === `m-doctor-${doctor.id}`
                        ? 'bg-[#0E253F] border-[#2f96ff] text-white'
                        : 'bg-white border-[#CBD5E1] text-[#0E253F]'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2.1} />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {content.specialists.length > 4 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllSpecialists((prev) => !prev)}
                aria-expanded={showAllSpecialists}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[15px] font-semibold active:bg-[#EEF3F9] transition-colors cursor-pointer"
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
                  className={`w-4.5 h-4.5 transition-transform duration-200 ${
                    showAllSpecialists ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE RESULTS (5 REAL SWIPEABLE CASES)
        ═══════════════════════════════════════════════════ */}
        <section id="m-results" className="cv-auto w-full bg-[#F4F7FB] py-12 border-t border-[#E5ECF4] scroll-mt-[66px]">
          <div className="px-4 text-center mb-6">
            <LinedKicker>{content.resultsKicker}</LinedKicker>
            <h2 className="mt-2.5 font-serif text-[clamp(26px,7.5vw,32px)] font-semibold text-[#0E253F] leading-[1.15]">
              {content.resultsHeading}
            </h2>
            <p className="mt-2.5 text-[17px] font-medium text-[#1E2E42] leading-[1.5]">
              {content.resultsSub}
            </p>
          </div>

          <div className="w-full border-y border-[#DCE4EE] bg-white">
            <ResultsShowcase content={content} compact />
          </div>

          <div className="mt-7 px-4 flex justify-center">
            <button
              type="button"
              onClick={() => {
                onSelectKey?.('m-results-btn');
                onOpenModal({ type: 'results' });
              }}
              className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E253F] text-white text-[16px] font-semibold border whitespace-nowrap cursor-pointer transition-all ${
                activeKey === 'm-results-btn'
                  ? 'neon-active'
                  : 'border-transparent'
              }`}
            >
              {content.viewResultsBtn}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE 5-CARD PRICING SLIDER
        ═══════════════════════════════════════════════════ */}
        <PricingSlider
          id="m-pricing"
          content={content}
          compact
          activeKey={activeKey}
          onSelectKey={onSelectKey}
          onSelectPlan={(plan) => onOpenModal({ type: 'pricing', plan })}
          onBookPlan={(plan) =>
            onOpenModal({
              type: 'book',
              defaultService: `${plan.serviceTitle} (${plan.price})`,
            })
          }
        />

        {/* ═══════════════════════════════════════════════════
            MOBILE CLINIC GALLERY
        ═══════════════════════════════════════════════════ */}
        <GallerySection
          id="m-gallery"
          content={content}
          compact
          activeKey={activeKey}
          onSelectKey={onSelectKey}
          onOpenImage={(index) => onOpenModal({ type: 'gallery', index })}
        />

        {/* ═══════════════════════════════════════════════════
            MOBILE TESTIMONIALS
        ═══════════════════════════════════════════════════ */}
        <section className="cv-auto w-full bg-[#F4F7FB] px-4 py-12">
          <div className="text-center mb-7">
            <LinedKicker>{content.testimonialsKicker}</LinedKicker>
            <p className="mt-2 text-[18px] font-semibold text-[#0E253F]">
              {content.testimonialsSub}
            </p>
          </div>

          <div className="grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#CBD5E1] shadow-sm text-[#0E253F] hover:bg-[#EEF3F9] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4.5 h-4.5 rtl:rotate-180" strokeWidth={2} />
            </button>

            <div className="w-full min-w-0 rounded-xl border border-[#DCE4EE] bg-white px-3.5 py-4 shadow-[0_2px_10px_rgba(14,37,63,0.04)] min-h-[144px] flex items-center overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing">
              <AnimatePresence mode="wait" custom={{ dir: testimonialDir, isRtl }}>
                <motion.div
                  key={activeTestimonial.id}
                  custom={{ dir: testimonialDir, isRtl }}
                  variants={{
                    enter: (c: { dir: 1 | -1; isRtl: boolean }) => ({
                      opacity: 0,
                      x: c.dir * (c.isRtl ? -26 : 26),
                    }),
                    center: { opacity: 1, x: 0 },
                    exit: (c: { dir: 1 | -1; isRtl: boolean }) => ({
                      opacity: 0,
                      x: c.dir * (c.isRtl ? 26 : -26),
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  dragMomentum={false}
                  dragDirectionLock
                  onDragEnd={handleTestimonialDragEnd}
                  className="w-full grid grid-cols-1 min-[390px]:grid-cols-[auto_minmax(0,1fr)] items-center gap-3 text-center min-[390px]:text-start touch-pan-y"
                >
                  <div className="flex justify-center">
                    {activeTestimonial.id === 'sarah-m' ? (
                      <div className="relative w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full overflow-hidden border-2 border-[#DCE4EE] bg-[#EEF3F9] shrink-0 shadow-sm">
                        <Image
                          src={CLINIC_IMAGES.patientSarah}
                          alt={activeTestimonial.author}
                          fill
                          quality={78}
                          sizes="80px"
                          referrerPolicy="no-referrer"
                          draggable={false}
                          className="object-cover object-[74%_24%] scale-[1.55] pointer-events-none"
                        />
                      </div>
                    ) : (
                      <MonogramPortrait
                        name={activeTestimonial.author}
                        variant="avatar"
                        className="w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] shrink-0"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div
                      className="flex items-center justify-center min-[390px]:justify-start gap-0.5 mb-1.5"
                      aria-label={`${activeTestimonial.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 text-[#C8962E] fill-[#C8962E]"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[13.5px] sm:text-[14.5px] font-medium text-[#0E253F] leading-[1.45]">
                      {activeTestimonial.quote}
                    </blockquote>
                    <p className="mt-1.5 text-[13.5px] font-bold text-[#0E253F]">
                      {activeTestimonial.author}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#CBD5E1] shadow-sm text-[#0E253F] hover:bg-[#EEF3F9] transition-colors cursor-pointer shrink-0"
            >
              <ArrowRight className="w-4.5 h-4.5 rtl:rotate-180" strokeWidth={2} />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5">
            {content.testimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => {
                  setTestimonialDir(idx >= testimonialIdx ? 1 : -1);
                  setTestimonialIdx(idx);
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === testimonialIdx
                    ? 'w-7 bg-[#0E253F]'
                    : 'w-2.5 bg-[#0E253F]/25'
                }`}
              />
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE FAQ
        ═══════════════════════════════════════════════════ */}
        <section id="m-faq" className="cv-auto w-full bg-white px-4 py-12 scroll-mt-[66px]">
          <div className="text-center mb-6">
            <LinedKicker>{content.faqKicker}</LinedKicker>
            <p className="mt-2 text-[17px] font-semibold text-[#0E253F]">
              {content.faqSub}
            </p>
          </div>

          <div className="space-y-2.5">
            {visibleFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border bg-white overflow-hidden transition-all ${
                    activeKey === `m-faq-${item.id}`
                      ? 'neon-active'
                      : 'border-[#CBD5E1]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectKey?.(`m-faq-${item.id}`);
                      setOpenFaqId(isOpen ? null : item.id);
                    }}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-2.5 px-3.5 py-3 text-start text-[15px] font-semibold text-[#0E253F] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span className="shrink-0 text-[#0E253F]">
                      {isOpen ? (
                        <Minus className="w-4.5 h-4.5" strokeWidth={2.2} />
                      ) : (
                        <Plus className="w-4.5 h-4.5" strokeWidth={2.2} />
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
                        <p className="px-3.5 pb-3 pt-2 text-[14px] font-medium leading-[1.52] text-[#1E2E42] border-t border-[#E8EEF5]">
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
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllFaqs((prev) => !prev)}
                aria-expanded={showAllFaqs}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[15px] font-semibold active:bg-[#EEF3F9] transition-colors cursor-pointer"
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
                  className={`w-4.5 h-4.5 transition-transform duration-200 ${
                    showAllFaqs ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE ROUNDED NAVY CTA CARD
        ═══════════════════════════════════════════════════ */}
        <section className="w-full bg-white px-4 pt-2 pb-10">
          <div className="rounded-2xl bg-[#0E253F] text-white px-5 py-7 text-center flex flex-col items-center">
            <span
              className="flex items-center justify-center w-11 h-11 rounded-xl border-2 border-white/75 text-white mb-3"
              aria-hidden="true"
            >
              <Smile className="w-6.5 h-6.5" strokeWidth={1.6} />
            </span>
            <h2 className="font-serif text-[23px] font-medium leading-[1.2] text-white text-balance">
              {content.ctaHeading}
            </h2>
            <p className="mt-2 text-[15px] text-white/90">{content.ctaSub}</p>
            <button
              type="button"
              onClick={() => {
                onSelectKey?.('m-book-banner');
                onOpenModal({ type: 'book' });
              }}
              className={`mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0E253F] text-[15px] font-bold border border-transparent neon-book-pulse-dark whitespace-nowrap cursor-pointer ${
                activeKey === 'm-book-banner' ? 'neon-active-dark' : ''
              }`}
            >
              {content.bookBtn}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2.2} />
            </button>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            MOBILE VISIT OUR CLINIC + MAP + GLASSY WHATSAPP BTN
        ═══════════════════════════════════════════════════ */}
        <section id="m-contact" className="cv-auto w-full bg-white px-4 pb-10 scroll-mt-[66px]">
          <div className="text-center mb-5">
            <LinedKicker>{content.contactKicker}</LinedKicker>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3.5">
              <MapPin className="w-6 h-6 text-[#0E253F] shrink-0" strokeWidth={1.9} />
              <span className="text-[16px] sm:text-[17px] font-semibold text-[#0E253F] leading-snug break-words min-w-0">
                {content.address}
              </span>
            </div>
            <a
              href={`tel:${content.phone.replace(/\s+/g, '')}`}
              dir="ltr"
              className="flex items-center gap-3.5 text-[16px] sm:text-[17px] font-semibold text-[#0E253F] tabular-nums w-fit"
            >
              <Phone className="w-6 h-6 text-[#0E253F] shrink-0" strokeWidth={1.9} />
              {content.phone}
            </a>
            <a
              href={`mailto:${content.email}`}
              dir="ltr"
              className="flex items-center gap-3.5 text-[16px] sm:text-[17px] font-semibold text-[#0E253F] w-fit max-w-full break-all"
            >
              <Mail className="w-6 h-6 text-[#0E253F] shrink-0" strokeWidth={1.9} />
              {content.email}
            </a>
          </div>

          <InteractiveClinicMap
            label={content.mapFrameLabel}
            address={content.address}
            compact
          />

          <MapActionButtons content={content} compact />
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════
          MOBILE FULL-WIDTH DARK NAVY FOOTER + LINKS + LINKTREE
      ═══════════════════════════════════════════════════ */}
      <footer className="w-full bg-[#0E253F] text-white pt-9 pb-7 px-4 text-center">
        <div className="flex flex-col items-center">
          <span
            className="flex items-center justify-center w-12 h-12 rounded-2xl border-2 border-white/80 text-white mb-2"
            aria-hidden="true"
          >
            <Smile className="w-7 h-7" strokeWidth={1.6} />
          </span>
          <span className="font-serif text-[24px] font-semibold tracking-tight text-white">
            {content.brandName}
          </span>

          {/* Full Mobile Footer Navigation Links */}
          <nav
            aria-label="Mobile footer navigation"
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 max-w-xs"
          >
            {content.footerNav.map((link) => (
              <a
                key={link.section}
                href={`#m-${link.section}`}
                className="text-[16px] font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links + Linktree */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
            {([
              { key: 'facebook', label: 'Facebook', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL), Icon: Facebook },
              { key: 'instagram', label: 'Instagram', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL), Icon: Instagram },
              { key: 'linkedin', label: 'LinkedIn', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL), Icon: Linkedin },
              { key: 'twitter', label: 'Twitter', url: getSafeExternalUrl(process.env.NEXT_PUBLIC_TWITTER_URL), Icon: Twitter },
            ] as const).map(({ key, label, url, Icon }) => (
              <a
                key={key}
                href={url || '#m-contact'}
                target={url ? '_blank' : undefined}
                rel={url ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="text-white/90 hover:text-white transition-colors"
              >
                <Icon className="w-6 h-6" strokeWidth={1.8} />
              </a>
            ))}
            <a
              href={LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-white text-[15px] font-semibold hover:bg-white/25 transition-colors whitespace-nowrap"
            >
              <Link2 className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              <span>{content.linktreeLabel}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/20 space-y-2.5 text-[15px] font-medium text-white/90">
          <p>{content.copyright}</p>
          <div className="flex items-center justify-center gap-3 text-[14px] text-white/85">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'privacy' })}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              {content.privacy}
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'terms' })}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              {content.terms}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
