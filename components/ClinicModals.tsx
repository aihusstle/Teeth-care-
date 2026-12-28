'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  X,
  CheckCircle2,
  Play,
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Award,
  Stethoscope,
  Globe,
  Check,
  Tag,
  MessageSquareText,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/clinic-data';
import {
  WHATSAPP_NUMBER,
  type PricingPlan,
  type SiteContent,
  type SpecialistProfile,
} from '@/lib/translations';
import {
  CLINIC_IMAGES,
  GALLERY_MEDIA,
  getPricingImage,
  getServiceImage,
  getSpecialistImage,
} from '@/lib/clinic-images';
import { ResultsShowcase } from './ResultsShowcase';
import { WhatsAppIcon } from './WhatsAppIcon';
import { trackContactEvent, trackLeadEvent } from '@/lib/tracking';
import { parseClinicVideoUrl } from '@/lib/safe-url';

export type ModalState =
  | { type: 'none' }
  | { type: 'book'; defaultService?: string; defaultDoctor?: string }
  | { type: 'video' }
  | { type: 'about' }
  | { type: 'results' }
  | { type: 'gallery'; index: number }
  | { type: 'service'; service: ServiceItem }
  | { type: 'pricing'; plan: PricingPlan }
  | { type: 'doctor'; doctor: SpecialistProfile }
  | { type: 'privacy' }
  | { type: 'terms' };

interface ClinicModalsProps {
  modal: ModalState;
  content: SiteContent;
  onClose: () => void;
  onBookService: (serviceTitle: string, doctorName?: string) => void;
}

export function ClinicModals({
  modal,
  content,
  onClose,
  onBookService,
}: ClinicModalsProps) {
  useEffect(() => {
    if (modal.type === 'none') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal.type, onClose]);

  const modalKey =
    modal.type === 'book'
      ? `book-${modal.defaultService || 'default'}-${modal.defaultDoctor || 'any'}`
      : modal.type === 'service'
        ? `service-${modal.service.id}`
        : modal.type === 'pricing'
          ? `pricing-${modal.plan.id}`
          : modal.type === 'doctor'
            ? `doctor-${modal.doctor.id}`
            : modal.type === 'gallery'
              ? `gallery-${modal.index}`
              : modal.type;

  return (
    <AnimatePresence>
      {modal.type === 'gallery' ? (
        <GalleryLightbox
          key={`gallery-lb-${modal.index}`}
          initialIndex={modal.index}
          content={content}
          onClose={onClose}
        />
      ) : (
        modal.type !== 'none' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#081A2E]/72 p-3.5 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white border border-[#DCE4EE] shadow-2xl overflow-hidden overflow-x-hidden max-h-[92dvh] flex flex-col"
            >
              <ClinicModalInner
                key={modalKey}
                modal={modal}
                content={content}
                onClose={onClose}
                onBookService={onBookService}
              />
            </motion.div>
          </motion.div>
        )
      )}
    </AnimatePresence>
  );
}

function wrapSignedIndex(delta: number, count: number): number {
  const mod = ((delta % count) + count) % count;
  return mod > count / 2 ? mod - count : mod;
}

function CylinderSlide({
  index,
  count,
  smoothPos,
  cardWidth,
  radius,
  stepAngle,
  title,
  onSelect,
}: {
  index: number;
  count: number;
  smoothPos: MotionValue<number>;
  cardWidth: number;
  radius: number;
  stepAngle: number;
  title: string;
  onSelect: () => void;
}) {
  const media = GALLERY_MEDIA[index];
  const rel = useTransform(smoothPos, (pos) => wrapSignedIndex(index - pos, count));

  const transform = useTransform(rel, (r) => {
    const angleDeg = r * stepAngle;
    const rad = (angleDeg * Math.PI) / 180;
    const x = Math.sin(rad) * radius;
    const z = (Math.cos(rad) - 1) * radius;
    const scale = Math.max(0.64, 1 - Math.abs(r) * 0.12);
    return `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${(-angleDeg).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
  });

  const opacity = useTransform(rel, (r) => {
    const abs = Math.abs(r);
    if (abs >= 2.35) return 0;
    if (abs <= 1) return 1 - abs * 0.3;
    return Math.max(0, 0.7 - (abs - 1) * 0.56);
  });

  const zIndex = useTransform(rel, (r) => Math.round(40 - Math.abs(r) * 10));

  const cardHeight = Math.round(cardWidth * 0.72);

  return (
    <motion.div
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        marginLeft: `${-cardWidth / 2}px`,
        marginTop: `${-cardHeight / 2}px`,
        transform,
        opacity,
        zIndex,
        transformOrigin: 'center center',
        backfaceVisibility: 'hidden',
        contain: 'layout style paint',
        willChange: 'transform, opacity',
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className="absolute top-1/2 left-1/2 rounded-2xl overflow-hidden bg-[#0A1E36] border border-white/20 shadow-[0_20px_48px_rgba(0,0,0,0.48)] select-none"
    >
      <Image
        src={media.src}
        alt={title}
        fill
        loading="eager"
        decoding="async"
        quality={72}
        draggable={false}
        sizes="(max-width: 640px) 82vw, 540px"
        referrerPolicy="no-referrer"
        className="object-cover object-center pointer-events-none"
      />
    </motion.div>
  );
}

function GalleryLightbox({
  initialIndex,
  content,
  onClose,
}: {
  initialIndex: number;
  content: SiteContent;
  onClose: () => void;
}) {
  const count = GALLERY_MEDIA.length;
  const isAr = content.switchLabel === 'EN';

  const [activeIdx, setActiveIdx] = useState(
    ((initialIndex % count) + count) % count
  );
  const [dims, setDims] = useState({ cardWidth: 500, radius: 460, stepAngle: 42 });

  useEffect(() => {
    const updateDims = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw < 640) {
        const w = Math.min(Math.round(vw * 0.78), 310, Math.round((vh * 0.5) / 0.72));
        setDims({ cardWidth: Math.max(220, w), radius: Math.round(w * 0.96), stepAngle: 44 });
      } else if (vw < 1024) {
        const w = Math.min(Math.round(vw * 0.58), 440, Math.round((vh * 0.56) / 0.72));
        setDims({ cardWidth: Math.max(300, w), radius: Math.round(w * 0.94), stepAngle: 42 });
      } else {
        const w = Math.min(Math.round(vw * 0.44), 560, Math.round((vh * 0.6) / 0.72));
        setDims({ cardWidth: Math.max(380, w), radius: Math.round(w * 0.92), stepAngle: 40 });
      }
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  const position = useMotionValue(initialIndex);
  const smoothPos = useSpring(position, {
    stiffness: 155,
    damping: 24,
    mass: 0.85,
  });

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startPos: number;
    lastX: number;
    lastTime: number;
    velocity: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startPos: initialIndex,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });

  const syncActiveFromTarget = useCallback(
    (targetPos: number) => {
      const normalized = ((Math.round(targetPos) % count) + count) % count;
      setActiveIdx(normalized);
    },
    [count]
  );

  const rotateBy = useCallback(
    (delta: number) => {
      const next = Math.round(position.get()) + delta;
      position.set(next);
      syncActiveFromTarget(next);
    },
    [position, syncActiveFromTarget]
  );

  const goToSlide = useCallback(
    (targetIndex: number) => {
      const current = Math.round(position.get());
      const diff = wrapSignedIndex(targetIndex - current, count);
      if (diff === 0) return;
      const next = current + diff;
      position.set(next);
      syncActiveFromTarget(next);
    },
    [count, position, syncActiveFromTarget]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rotateBy(isAr ? 1 : -1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        rotateBy(isAr ? -1 : 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isAr, rotateBy]);

  // Smooth wheel / trackpad horizontal swipe support
  const wheelLockRef = useRef(0);
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (Math.abs(dominant) < 16) return;
    const now = performance.now();
    if (now - wheelLockRef.current < 420) return;
    wheelLockRef.current = now;
    rotateBy(dominant > 0 ? 1 : -1);
  };

  // Smooth, unhurried 1:1 drag across the cylindrical stage
  const dragUnitPx = Math.max(190, Math.min(dims.cardWidth * 0.85, 320));

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors
    }
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startPos: position.get(),
      lastX: e.clientX,
      lastTime: now,
      velocity: 0,
      moved: false,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.moved = true;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    const instantV = (e.clientX - d.lastX) / dt;
    d.velocity = d.velocity * 0.5 + instantV * 0.5;
    d.lastX = e.clientX;
    d.lastTime = now;

    position.set(d.startPos - dx / dragUnitPx);
  };

  const handleStagePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
    d.active = false;
    d.pointerId = null;

    if (d.moved) {
      const base = Math.round(d.startPos);
      const current = position.get();
      const momentumOffset = -(d.velocity * 95) / dragUnitPx;
      const rawTarget = Math.round(current + momentumOffset);
      // Calm, controlled browsing: move cleanly 1 slide at a time per swipe
      const clampedTarget = Math.max(base - 1, Math.min(base + 1, rawTarget));
      position.set(clampedTarget);
      syncActiveFromTarget(clampedTarget);
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    }
  };

  const handleSlideTap = (slideIdx: number) => {
    if (dragRef.current.moved) return;
    if (Math.abs(wrapSignedIndex(slideIdx - position.get(), count)) > 2.2) return;
    goToSlide(slideIdx);
  };

  const activeMeta = content.galleryItems[activeIdx];
  const stageHeight = Math.round(dims.cardWidth * 0.72) + 32;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#04101D]/94 overflow-hidden cursor-pointer px-2 sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-label={activeMeta?.title || 'Clinic gallery'}
    >
      {/* Fixed Close X Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label={isAr ? 'إغلاق الصورة' : 'Close image'}
        className="fixed top-4 end-4 sm:top-6 sm:end-6 z-[95] flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#0E253F] shadow-[0_8px_28px_rgba(0,0,0,0.45)] hover:bg-[#EEF3F9] active:scale-95 transition-all cursor-pointer"
      >
        <X className="w-6 h-6" strokeWidth={2.4} />
      </button>

      {/* Cylindrical 3D Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        onWheel={handleWheel}
        dir="ltr"
        className="relative w-full max-w-6xl cursor-default"
      >
        <div
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerEnd}
          onPointerCancel={handleStagePointerEnd}
          style={{
            height: `${stageHeight}px`,
            perspective: '1050px',
            touchAction: 'pan-y',
          }}
          className="relative w-full flex items-center justify-center overflow-visible select-none cursor-grab active:cursor-grabbing"
        >
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full"
          >
            {GALLERY_MEDIA.map((media, i) => (
              <CylinderSlide
                key={media.id}
                index={i}
                count={count}
                smoothPos={smoothPos}
                cardWidth={dims.cardWidth}
                radius={dims.radius}
                stepAngle={dims.stepAngle}
                title={content.galleryItems[i]?.title || 'Clinic photo'}
                onSelect={() => handleSlideTap(i)}
              />
            ))}
          </div>
        </div>

        {/* Clean Title, Caption & Controls Bar */}
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className="mt-4 sm:mt-6 flex flex-col items-center text-center px-4 text-white"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="max-w-xl"
            >
              <h3 className="font-serif text-[20px] sm:text-[25px] font-semibold leading-snug">
                {activeMeta?.title}
              </h3>
              {activeMeta?.caption && (
                <p className="mt-1 text-[14px] sm:text-[16px] text-white/78 leading-relaxed">
                  {activeMeta.caption}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls & Indicator Dots */}
          <div className="mt-4 flex items-center justify-center gap-3.5" dir="ltr">
            <button
              type="button"
              onClick={() => rotateBy(-1)}
              aria-label={isAr ? 'الصورة السابقة' : 'Previous photo'}
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/14 border border-white/25 text-white hover:bg-white hover:text-[#0E253F] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
            </button>

            <div className="flex items-center gap-2 px-1">
              {GALLERY_MEDIA.map((media, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={media.id}
                    type="button"
                    onClick={() => goToSlide(i)}
                    aria-label={content.galleryItems[i]?.title || `Photo ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      active
                        ? 'w-7 bg-white'
                        : 'w-2 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => rotateBy(1)}
              aria-label={isAr ? 'الصورة التالية' : 'Next photo'}
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/14 border border-white/25 text-white hover:bg-white hover:text-[#0E253F] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.2} />
            </button>
          </div>

          <p className="mt-2.5 text-[12.5px] font-semibold text-[#9CC9FF] tabular-nums tracking-wide">
            {activeIdx + 1} / {count}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ModalBookFooter({
  bookLabel,
  whatsappLabel,
  whatsappText,
  onBook,
}: {
  bookLabel: string;
  whatsappLabel: string;
  whatsappText: string;
  onBook: () => void;
}) {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
  return (
    <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <button
        type="button"
        onClick={onBook}
        className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0E253F] text-white text-[16.5px] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors cursor-pointer"
      >
        <Calendar className="w-5 h-5 shrink-0" />
        <span>{bookLabel}</span>
        <ArrowRight className="w-5 h-5 rtl:rotate-180 shrink-0" />
      </button>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('whatsapp')}
        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F7FAFD] border border-[#25D366]/65 text-[#0B4D26] text-[16px] font-bold hover:bg-[#25D366]/15 transition-colors whitespace-nowrap"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366] text-white shrink-0">
          <WhatsAppIcon className="w-4.5 h-4.5" />
        </span>
        <span>{whatsappLabel}</span>
      </a>
    </div>
  );
}

function ClinicModalInner({
  modal,
  content,
  onClose,
  onBookService,
}: {
  modal: Exclude<ModalState, { type: 'none' }>;
  content: SiteContent;
  onClose: () => void;
  onBookService: (serviceTitle: string, doctorName?: string) => void;
}) {
  const m = content.modal;
  const isAr = content.switchLabel === 'EN';
  const anyDoctorLabel = isAr ? 'أي طبيب متاح' : 'Any Available Specialist';
  const doctorFieldLabel = isAr ? 'اختر الطبيب' : 'Preferred Doctor';
  const serviceOptions = content.mobileServices;

  const flexibleTimeLabel = isAr ? 'أي وقت (مرن)' : 'Flexible / Any Time';
  const serviceChoices = serviceOptions.map((item) => ({
    value: item.title,
    label: item.title,
    meta: item.duration,
    kind: 'service' as const,
  }));
  const planChoices = content.pricingPlans.map((plan) => ({
    value: `${plan.serviceTitle} (${plan.price})`,
    label: plan.serviceTitle,
    meta: plan.price,
    kind: 'plan' as const,
  }));
  const allBookingChoices = [...serviceChoices, ...planChoices];
  const allTimeSlots = [...m.timeSlots, flexibleTimeLabel];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    modal.type === 'book'
      ? modal.defaultService || allBookingChoices[0].value
      : allBookingChoices[0].value
  );
  const [doctor, setDoctor] = useState(
    modal.type === 'book' && modal.defaultDoctor ? modal.defaultDoctor : ''
  );
  const [serviceOpen, setServiceOpen] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(m.timeSlots[0]);
  const [customTime, setCustomTime] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [webhookSaved, setWebhookSaved] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const videoSource = parseClinicVideoUrl(process.env.NEXT_PUBLIC_CLINIC_VIDEO_URL);

  const selectedServiceObj = allBookingChoices.find((c) => c.value === service);
  const selectedDoctorObj = content.specialists.find((sp) => sp.name === doctor);
  const trimmedCustomTime = customTime.trim();
  const effectiveTimeLabel = trimmedCustomTime
    ? timeSlot === flexibleTimeLabel
      ? trimmedCustomTime
      : `${timeSlot} • ${trimmedCustomTime}`
    : timeSlot;

  const buildWhatsappBookingText = () => {
    const lines = [
      m.whatsappSummaryIntro,
      `• ${m.fullName}: ${name.trim() || '-'}`,
      `• ${m.phoneNumber}: ${phone.trim() || '-'}`,
      `• ${m.emailAddress}: ${email.trim() || '-'}`,
      `• ${m.dentalService}: ${service}`,
      `• ${doctorFieldLabel}: ${doctor || anyDoctorLabel}`,
      `• ${m.preferredDate}: ${date || '-'}`,
      `• ${m.preferredTime}: ${effectiveTimeLabel}`,
    ];
    if (notes.trim()) {
      lines.push(`• ${m.notesLabel}: ${notes.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappBookingHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildWhatsappBookingText()
  )}`;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError(m.formErrorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(m.formErrorEmail);
      return;
    }
    setError('');
    setWebhookSaved(false);
    setSubmitted(true);
    trackLeadEvent(service);

    // Optional silent background backup to the clinic's private Google Sheets webhook
    void fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        service,
        doctor: doctor || anyDoctorLabel,
        date,
        timeSlot: effectiveTimeLabel,
        notes: notes.trim(),
        lang: isAr ? 'ar' : 'en',
        website,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { saved?: boolean } | null) => {
        if (data?.saved) setWebhookSaved(true);
      })
      .catch(() => {
        // Non-blocking: WhatsApp booking always remains available
      });
  };

  return (
    <>
      <div className="shrink-0 flex items-center justify-between px-5 sm:px-8 py-4.5 border-b border-[#E2E8F0] bg-white">
        <h3 className="font-serif text-[22px] sm:text-[26px] font-semibold text-[#0E253F] truncate pe-3">
          {modal.type === 'book' && m.bookTitle}
          {modal.type === 'video' && m.videoTitle}
          {modal.type === 'about' && m.aboutTitle}
          {modal.type === 'results' && m.resultsTitle}
          {modal.type === 'service' && modal.service.title}
          {modal.type === 'pricing' && modal.plan.serviceTitle}
          {modal.type === 'doctor' && modal.doctor.name}
          {modal.type === 'privacy' && content.privacy}
          {modal.type === 'terms' && content.terms}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="flex items-center justify-center w-10 h-10 rounded-full border border-[#CBD5E1] text-[#0E253F] hover:bg-[#EEF3F9] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5.5 h-5.5" />
        </button>
      </div>

      <div className="flex-1 w-full max-w-full min-w-0 px-5 sm:px-8 py-5 sm:py-6 overflow-y-auto overflow-x-hidden overscroll-contain overscroll-x-contain bg-white">
        {modal.type === 'book' && (
          <>
            {submitted ? (
              <div className="flex flex-col items-center text-center py-4 w-full min-w-0">
                <div className="flex items-center justify-center w-18 h-18 rounded-full bg-[#25D366]/14 text-[#169C49] mb-4">
                  <CheckCircle2 className="w-10 h-10" strokeWidth={1.9} />
                </div>
                <h4 className="font-serif text-[26px] sm:text-[28px] font-semibold text-[#0E253F]">
                  {m.receivedTitle}
                </h4>
                <p className="mt-2.5 text-[16.5px] sm:text-[17.5px] text-[#1E2E42] max-w-md leading-relaxed">
                  {m.receivedDesc(name, service)}
                </p>

                {/* Crisp Formatted WhatsApp Message Preview Card */}
                <div className="mt-5 w-full min-w-0 rounded-2xl bg-[#F4F8FC] border border-[#DCE4EE] p-4 sm:p-5 text-start space-y-2.5 text-[15px] text-[#0E253F]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#DCE4EE]">
                    <span className="font-bold min-w-0 break-words">{service}</span>
                    {date && (
                      <span
                        dir="ltr"
                        className="text-[13px] font-semibold text-[#0E253F] bg-white border border-[#DCE4EE] rounded-full px-3 py-0.5 tabular-nums shrink-0"
                      >
                        {date}
                      </span>
                    )}
                  </div>
                  <p className="break-words">
                    <span className="font-semibold text-[#3A4D63]">{m.fullName}: </span>
                    {name}
                  </p>
                  <p className="break-words">
                    <span className="font-semibold text-[#3A4D63]">{m.phoneNumber}: </span>
                    <span dir="ltr">{phone}</span>
                  </p>
                  <p className="break-words">
                    <span className="font-semibold text-[#3A4D63]">{doctorFieldLabel}: </span>
                    {doctor || anyDoctorLabel}
                  </p>
                  <p className="break-words">
                    <span className="font-semibold text-[#3A4D63]">{m.preferredTime}: </span>
                    <span dir="auto">{effectiveTimeLabel}</span>
                  </p>
                  {notes.trim() && (
                    <p className="pt-2 border-t border-[#DCE4EE]/80 break-words">
                      <span className="font-semibold text-[#3A4D63]">{m.notesLabel}: </span>
                      {notes}
                    </p>
                  )}
                  {webhookSaved && (
                    <p className="pt-2 border-t border-[#DCE4EE]/80 text-[13.5px] font-semibold text-[#169C49]">
                      {isAr
                        ? 'تم حفظ نسخة من طلبك لدى العيادة بنجاح.'
                        : 'A copy of your request has been saved with the clinic.'}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactEvent('whatsapp')}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-[17px] font-bold border border-transparent neon-book-pulse hover:bg-[#1EBE5B] transition-colors"
                  >
                    <WhatsAppIcon className="w-5.5 h-5.5 shrink-0" />
                    <span>{m.sendWhatsappBooking}</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-3.5 rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] text-[16px] font-semibold hover:bg-[#EEF3F9] transition-colors cursor-pointer"
                  >
                    {m.backBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="space-y-4.5 w-full max-w-full min-w-0"
                noValidate
              >
                {/* Hidden honeypot field against automated spam */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="booking-website">Website</label>
                  <input
                    id="booking-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full min-w-0">
                  <div className="min-w-0 max-w-full">
                    <label className="block text-[15.5px] font-semibold text-[#0E253F] mb-1.5">
                      {m.fullName}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full min-w-0 max-w-full box-border rounded-xl bg-[#F8FAFD] border border-[#CBD5E1] px-4 py-3 text-[16px] text-[#0E253F] focus:bg-white focus:outline-none focus:border-[#0E253F] transition-colors"
                    />
                  </div>
                  <div className="min-w-0 max-w-full">
                    <label className="block text-[15.5px] font-semibold text-[#0E253F] mb-1.5">
                      {m.phoneNumber}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="block w-full min-w-0 max-w-full box-border rounded-xl bg-[#F8FAFD] border border-[#CBD5E1] px-4 py-3 text-[16px] text-[#0E253F] focus:bg-white focus:outline-none focus:border-[#0E253F] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full min-w-0">
                  <div className="min-w-0 max-w-full">
                    <label className="block text-[15.5px] font-semibold text-[#0E253F] mb-1.5">
                      {m.emailAddress}
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full min-w-0 max-w-full box-border rounded-xl bg-[#F8FAFD] border border-[#CBD5E1] px-4 py-3 text-[16px] text-[#0E253F] focus:bg-white focus:outline-none focus:border-[#0E253F] transition-colors"
                    />
                  </div>
                  <div className="min-w-0 max-w-full overflow-hidden">
                    <label className="block text-[15.5px] font-semibold text-[#0E253F] mb-1.5">
                      {m.preferredDate}
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="block w-full min-w-0 max-w-full box-border appearance-none rounded-xl bg-[#F8FAFD] border border-[#CBD5E1] px-4 py-3 text-[16px] text-[#0E253F] focus:bg-white focus:outline-none focus:border-[#0E253F] transition-colors"
                    />
                  </div>
                </div>

                {/* In-Flow Service & Plan Picker Card (Zero clipping, zero horizontal drift) */}
                <div className="w-full min-w-0 max-w-full">
                  <label className="block text-[15.5px] font-semibold text-[#0E253F] mb-1.5">
                    {m.dentalService}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setServiceOpen((o) => !o);
                      setDoctorOpen(false);
                    }}
                    aria-haspopup="listbox"
                    aria-expanded={serviceOpen}
                    className={`w-full min-w-0 max-w-full flex items-center justify-between gap-3 rounded-2xl p-3 text-start transition-all cursor-pointer border ${
                      serviceOpen
                        ? 'bg-white border-[#0E253F] ring-2 ring-[#0E253F]/10'
                        : 'bg-[#F8FAFD] border-[#CBD5E1] hover:border-[#0E253F]/50'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] text-[#0E253F] shrink-0">
                        {selectedServiceObj?.kind === 'plan' ? (
                          <Tag className="w-4.5 h-4.5" />
                        ) : (
                          <Stethoscope className="w-4.5 h-4.5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15.5px] font-semibold text-[#0E253F] truncate">
                          {selectedServiceObj?.label || service || m.selectServicePlaceholder}
                        </span>
                        {selectedServiceObj?.meta && (
                          <span className="block text-[13px] font-medium text-[#3A4D63] truncate">
                            {selectedServiceObj.kind === 'plan'
                              ? isAr
                                ? `باقة علاجية • ${selectedServiceObj.meta}`
                                : `Package • ${selectedServiceObj.meta}`
                              : selectedServiceObj.meta}
                          </span>
                        )}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3A4D63] shrink-0 transition-transform duration-200 ${
                        serviceOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {serviceOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden w-full min-w-0"
                      >
                        <div
                          role="listbox"
                          className="mt-2 w-full min-w-0 rounded-2xl bg-[#F8FAFD] border border-[#DCE4EE] max-h-[250px] overflow-y-auto overflow-x-hidden p-2 space-y-2.5"
                        >
                          <div className="space-y-1">
                            <p className="px-2.5 pt-0.5 text-[12px] font-bold tracking-wide text-[#5A6D82]">
                              {isAr ? 'الخدمات العلاجية' : 'Clinical Services'}
                            </p>
                            {serviceChoices.map((choice) => {
                              const isSelected = service === choice.value;
                              return (
                                <button
                                  key={choice.value}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setService(choice.value);
                                    setServiceOpen(false);
                                  }}
                                  className={`w-full min-w-0 flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-white border-[#0E253F] text-[#0E253F] shadow-xs'
                                      : 'bg-white/75 border-transparent text-[#1E2E42] hover:bg-white hover:border-[#CBD5E1]'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                    <span
                                      className={`flex items-center justify-center w-8.5 h-8.5 rounded-lg shrink-0 ${
                                        isSelected
                                          ? 'bg-[#0E253F] text-white'
                                          : 'bg-[#EEF3F9] text-[#0E253F]'
                                      }`}
                                    >
                                      <Stethoscope className="w-4 h-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-[14.5px] font-semibold text-[#0E253F] truncate">
                                        {choice.label}
                                      </p>
                                      <p className="text-[12.5px] text-[#3A4D63] truncate">
                                        {choice.meta}
                                      </p>
                                    </div>
                                  </div>
                                  {isSelected && (
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0E253F] text-white shrink-0">
                                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          <div className="space-y-1 pt-2 border-t border-[#DCE4EE]">
                            <p className="px-2.5 text-[12px] font-bold tracking-wide text-[#5A6D82]">
                              {isAr ? 'الباقات والأسعار' : 'Pricing Packages'}
                            </p>
                            {planChoices.map((choice) => {
                              const isSelected = service === choice.value;
                              return (
                                <button
                                  key={choice.value}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setService(choice.value);
                                    setServiceOpen(false);
                                  }}
                                  className={`w-full min-w-0 flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-white border-[#0E253F] text-[#0E253F] shadow-xs'
                                      : 'bg-white/75 border-transparent text-[#1E2E42] hover:bg-white hover:border-[#CBD5E1]'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                    <span
                                      className={`flex items-center justify-center w-8.5 h-8.5 rounded-lg shrink-0 ${
                                        isSelected
                                          ? 'bg-[#0E253F] text-white'
                                          : 'bg-[#EEF3F9] text-[#0E253F]'
                                      }`}
                                    >
                                      <Tag className="w-4 h-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-[14.5px] font-semibold text-[#0E253F] truncate">
                                        {choice.label}
                                      </p>
                                      <p className="text-[12.5px] font-semibold text-[#3A4D63] tabular-nums truncate">
                                        {choice.meta}
                                      </p>
                                    </div>
                                  </div>
                                  {isSelected && (
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0E253F] text-white shrink-0">
                                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* In-Flow Doctor Picker Card */}
                <div className="w-full min-w-0 max-w-full">
                  <label className="block text-[15.5px] font-semibold text-[#0E253F] mb-1.5">
                    {doctorFieldLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setDoctorOpen((o) => !o);
                      setServiceOpen(false);
                    }}
                    aria-haspopup="listbox"
                    aria-expanded={doctorOpen}
                    className={`w-full min-w-0 max-w-full flex items-center justify-between gap-3 rounded-2xl p-3 text-start transition-all cursor-pointer border ${
                      doctorOpen
                        ? 'bg-white border-[#0E253F] ring-2 ring-[#0E253F]/10'
                        : 'bg-[#F8FAFD] border-[#CBD5E1] hover:border-[#0E253F]/50'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0 flex-1">
                      {selectedDoctorObj ? (
                        <span className="relative w-10 h-10 rounded-full overflow-hidden border border-[#DCE4EE] shrink-0">
                          <Image
                            src={getSpecialistImage(selectedDoctorObj.id)}
                            alt={selectedDoctorObj.name}
                            fill
                            sizes="40px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-top"
                          />
                        </span>
                      ) : (
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EEF3F9] border border-[#DCE4EE] text-[#0E253F] shrink-0">
                          <Stethoscope className="w-4.5 h-4.5" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15.5px] font-semibold text-[#0E253F] truncate">
                          {doctor || anyDoctorLabel}
                        </span>
                        <span className="block text-[13px] font-medium text-[#3A4D63] truncate">
                          {selectedDoctorObj
                            ? selectedDoctorObj.role
                            : isAr
                              ? 'أقرب موعد متاح لدى الفريق'
                              : 'Fastest available specialist slot'}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3A4D63] shrink-0 transition-transform duration-200 ${
                        doctorOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {doctorOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden w-full min-w-0"
                      >
                        <div
                          role="listbox"
                          className="mt-2 w-full min-w-0 rounded-2xl bg-[#F8FAFD] border border-[#DCE4EE] max-h-[240px] overflow-y-auto overflow-x-hidden p-2 space-y-1.5"
                        >
                          <button
                            type="button"
                            role="option"
                            aria-selected={!doctor}
                            onClick={() => {
                              setDoctor('');
                              setDoctorOpen(false);
                            }}
                            className={`w-full min-w-0 flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                              !doctor
                                ? 'bg-white border-[#0E253F] text-[#0E253F] shadow-xs'
                                : 'bg-white/75 border-transparent text-[#1E2E42] hover:bg-white hover:border-[#CBD5E1]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              <span
                                className={`flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                                  !doctor
                                    ? 'bg-[#0E253F] text-white'
                                    : 'bg-[#EEF3F9] text-[#0E253F]'
                                }`}
                              >
                                <Stethoscope className="w-4 h-4" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-[14.5px] font-semibold text-[#0E253F] truncate">
                                  {anyDoctorLabel}
                                </p>
                                <p className="text-[12.5px] text-[#3A4D63] truncate">
                                  {isAr ? 'أقرب موعد متاح' : 'Fastest available slot'}
                                </p>
                              </div>
                            </div>
                            {!doctor && (
                              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0E253F] text-white shrink-0">
                                <Check className="w-3.5 h-3.5" strokeWidth={3} />
                              </span>
                            )}
                          </button>

                          {content.specialists.map((sp) => {
                            const isSelected = doctor === sp.name;
                            return (
                              <button
                                key={sp.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setDoctor(sp.name);
                                  setDoctorOpen(false);
                                }}
                                className={`w-full min-w-0 flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-white border-[#0E253F] text-[#0E253F] shadow-xs'
                                    : 'bg-white/75 border-transparent text-[#1E2E42] hover:bg-white hover:border-[#CBD5E1]'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                  <span className="relative w-9 h-9 rounded-full overflow-hidden border border-[#DCE4EE] shrink-0">
                                    <Image
                                      src={getSpecialistImage(sp.id)}
                                      alt={sp.name}
                                      fill
                                      sizes="36px"
                                      referrerPolicy="no-referrer"
                                      className="object-cover object-top"
                                    />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-[14.5px] font-semibold text-[#0E253F] truncate">
                                      {sp.name}
                                    </p>
                                    <p className="text-[12.5px] text-[#3A4D63] truncate">
                                      {sp.role}
                                    </p>
                                  </div>
                                </div>
                                {isSelected && (
                                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0E253F] text-white shrink-0">
                                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Flexible Preferred Time Picker (Period Pills + Optional Exact Hour) */}
                <div className="w-full min-w-0 max-w-full space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-[15.5px] font-semibold text-[#0E253F]">
                      {m.preferredTime}
                    </label>
                    <span className="text-[12.5px] font-medium text-[#5A6D82]">
                      {isAr ? 'فترة أو ساعة محددة' : 'Period or exact time'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 w-full min-w-0">
                    {allTimeSlots.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`min-w-0 px-3 py-2.5 rounded-xl border text-[13.5px] sm:text-[14px] font-semibold leading-snug text-center transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0E253F] border-[#0E253F] text-white shadow-sm'
                              : 'bg-[#F8FAFD] border-[#CBD5E1] text-[#0E253F] hover:bg-[#EEF3F9]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>

                  {/* Optional Exact Preferred Time */}
                  <div className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFD] border border-[#DCE4EE] px-3.5 py-2.5 w-full min-w-0 max-w-full overflow-hidden">
                    <Clock className="w-4.5 h-4.5 text-[#3A4D63] shrink-0" />
                    <label
                      htmlFor="booking-exact-time"
                      className="text-[13.5px] font-medium text-[#3A4D63] shrink-0"
                    >
                      {isAr ? 'ساعة محددة' : 'Exact time'}
                    </label>
                    <input
                      id="booking-exact-time"
                      type="time"
                      dir="ltr"
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className="flex-1 min-w-0 max-w-full box-border appearance-none rounded-lg bg-white border border-[#CBD5E1] px-2.5 py-1.5 text-[14.5px] font-medium text-[#0E253F] focus:outline-none focus:border-[#0E253F]"
                    />
                    {customTime && (
                      <button
                        type="button"
                        onClick={() => setCustomTime('')}
                        aria-label={isAr ? 'مسح الوقت المحدد' : 'Clear exact time'}
                        className="flex items-center justify-center w-7 h-7 rounded-full border border-[#CBD5E1] bg-white text-[#3A4D63] hover:text-[#0E253F] hover:bg-[#EEF3F9] cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Additional Notes Field (Forwarded directly to WhatsApp!) */}
                <div className="w-full min-w-0 max-w-full">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold text-[#0E253F]">
                      <MessageSquareText className="w-4.5 h-4.5 text-[#3A4D63]" />
                      {m.notesLabel}
                    </label>
                    <span className="text-[13px] font-medium text-[#5A6D82]">
                      {m.optionalLabel}
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={m.notesPlaceholder}
                    className="block w-full min-w-0 max-w-full box-border rounded-xl bg-[#F8FAFD] border border-[#CBD5E1] px-4 py-3 text-[15.5px] text-[#0E253F] placeholder:text-[#7A8DA2] focus:bg-white focus:outline-none focus:border-[#0E253F] transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="text-[15px] font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E253F] text-white text-[16.5px] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>{m.confirmRequest}</span>
                    <ArrowRight className="w-5 h-5 rtl:rotate-180 shrink-0" />
                  </button>
                  <p className="text-center text-[13.5px] font-medium text-[#3A4D63]">
                    {m.directWhatsappHint}
                  </p>
                </div>
              </form>
            )}
          </>
        )}

        {modal.type === 'video' && (
          <div className="space-y-5">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#DCE4EE] bg-[#0E253F] flex flex-col items-center justify-center px-4 text-center">
              {isPlaying && videoSource.kind === 'embed' ? (
                <iframe
                  src={videoSource.src}
                  title={m.videoTitle}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : isPlaying && videoSource.kind === 'direct' ? (
                <video
                  src={videoSource.src}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <>
                  <Image
                    src={CLINIC_IMAGES.clinicInterior}
                    alt={m.videoTitle}
                    fill
                    sizes="(max-width: 768px) 92vw, 640px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-[#0E253F]/45"
                    aria-hidden="true"
                  />
                  {videoSource.kind !== 'none' && (
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      className="relative z-10 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#0E253F] shadow-xl hover:scale-105 transition-transform cursor-pointer"
                      aria-label={isAr ? 'تشغيل الفيديو' : 'Play video'}
                    >
                      <Play className="w-7 h-7 sm:w-9 sm:h-9 ms-1 fill-[#0E253F]" />
                    </button>
                  )}
                  <p className={`relative z-10 ${videoSource.kind !== 'none' ? 'mt-3 sm:mt-4' : ''} text-[18px] sm:text-[21px] font-semibold text-white drop-shadow`}>
                    {videoSource.kind !== 'none'
                      ? m.videoIdle
                      : isAr
                        ? 'فيديو الجولة التعريفية قريباً'
                        : 'Clinic Tour Video Coming Soon'}
                  </p>
                  <p className="relative z-10 mt-1 text-[14px] sm:text-[15.5px] text-white/90 drop-shadow max-w-md leading-snug">
                    {videoSource.kind !== 'none'
                      ? m.videoSub
                      : isAr
                        ? 'يمكنك حجز زيارة سريعة للتعرف على العيادة والفريق مباشرة.'
                        : 'Schedule a quick visit to meet our team and tour the clinic in person.'}
                  </p>
                </>
              )}
            </div>
            <p className="text-[16px] sm:text-[17.5px] text-[#1E2E42] leading-relaxed">{m.videoDesc}</p>
            {videoSource.kind === 'none' && (
              <button
                type="button"
                onClick={() => onBookService(content.mobileServices[0].title)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0E253F] text-white text-[15.5px] sm:text-[16.5px] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors cursor-pointer"
              >
                <Calendar className="w-5 h-5 shrink-0" />
                <span>
                  {isAr ? 'احجز جولة أو استشارة بالعيادة' : 'Book a Clinic Tour or Visit'}
                </span>
              </button>
            )}
          </div>
        )}

        {modal.type === 'privacy' && (
          <div className="space-y-4 text-[16px] text-[#1E2E42] leading-relaxed">
            <p className="text-[#0E253F] font-semibold">
              {isAr
                ? 'نحن في عيادة سمايل أورا نلتزم بحماية خصوصية بيانات مرضانا وزوار موقعنا.'
                : 'At SmileAura Dental Clinic, we are committed to protecting the privacy of our patients and website visitors.'}
            </p>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '1. البيانات التي نجمعها' : '1. Information We Collect'}
              </h4>
              <p>
                {isAr
                  ? 'عند إرسال طلب حجز، نجمع الاسم، رقم الهاتف، البريد الإلكتروني، الخدمة المختارة، الطبيب المفضل، التاريخ/الوقت، وأي ملاحظات تختار إضافتها طوعاً.'
                  : 'When you submit a booking request, we collect your name, phone number, email address, selected service, preferred doctor, date/time slot, and any notes you choose to provide.'}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '2. كيف تُستخدم البيانات وتُحفظ' : '2. How Your Data Is Used & Stored'}
              </h4>
              <p>
                {isAr
                  ? 'تُستخدم بياناتك فقط للتواصل معك وتأكيد موعدك عبر واتساب أو الهاتف. عند تفعيل الربط الخاص بالعيادة، تُحفظ نسخة من الطلب في جدول بيانات خاص ومقيد بالعيادة وحدها دون مشاركته مع أطراف ثالثة لأغراض تسويقية.'
                  : 'Your details are used solely to contact you and confirm your appointment via WhatsApp or phone. When enabled by the clinic, a copy of the request is stored privately in the clinic’s restricted booking sheet and is never sold or shared with third-party marketers.'}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '3. ملفات الارتباط والتحليلات' : '3. Cookies & Analytics'}
              </h4>
              <p>
                {isAr
                  ? 'قد تُستخدم أدوات قياس أداء وإعلانات اختيارية (مثل Google Analytics أو Meta Pixel) فقط عند تفعيلها من قِبل العيادة لفهم عدد الزيارات وتحسين جودة الخدمة.'
                  : 'Optional analytics and advertising pixels (such as Google Analytics or Meta Pixel) operate only when configured by the clinic to measure site performance and improve patient experience.'}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '4. حقوقك والتواصل معنا' : '4. Your Rights & Contact'}
              </h4>
              <p>
                {isAr
                  ? `يمكنك طلب تعديل أو حذف بياناتك في أي وقت بالتواصل معنا عبر البريد: ${content.email}.`
                  : `You may request access to, correction, or deletion of your personal details at any time by contacting us at ${content.email}.`}
              </p>
            </div>
          </div>
        )}

        {modal.type === 'terms' && (
          <div className="space-y-4 text-[16px] text-[#1E2E42] leading-relaxed">
            <p className="text-[#0E253F] font-semibold">
              {isAr
                ? 'باستخدام هذا الموقع فإنك توافق على الشروط الأساسية التالية:'
                : 'By using this website, you agree to the following basic terms:'}
            </p>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '1. الطبيعة المعلوماتية للمحتوى' : '1. Informational Purpose'}
              </h4>
              <p>
                {isAr
                  ? 'المعلومات والأسعار المعروضة على الموقع إرشادية ولا تغني عن الفحص الطبي المباشر والتشخيص الفردي لدى طبيب الأسنان المختص.'
                  : 'All treatment details and estimated prices displayed on this site are informational only and do not replace an in-person clinical examination and diagnosis.'}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '2. طلبات الحجز وتأكيد المواعيد' : '2. Booking Requests'}
              </h4>
              <p>
                {isAr
                  ? 'إرسال النموذج يُعد طلباً مبدئياً للموعد، ولا يصبح الموعد مؤكداً إلا بعد تأكيد فريق العيادة عبر واتساب أو الاتصال الهاتفي.'
                  : 'Submitting the booking form constitutes an appointment request. A visit is confirmed only after our clinic team confirms the time with you via WhatsApp or phone.'}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#0E253F]">
                {isAr ? '3. حقوق المحتوى والصور' : '3. Content & Intellectual Property'}
              </h4>
              <p>
                {isAr
                  ? 'جميع النصوص والتصميم والشعارات مملوكة للعيادة ولا يجوز إعادة نسخها أو استخدامها تجارياً دون إذن مسبق.'
                  : 'All copy, branding, and visual materials on this site belong to the clinic and may not be copied or reused commercially without prior permission.'}
              </p>
            </div>
          </div>
        )}

        {modal.type === 'about' && (
          <div className="space-y-6">
            <p className="text-[18px] text-[#1E2E42] leading-relaxed">
              {m.aboutModalDesc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {m.aboutFeatures.map((feat, idx) => (
                <div
                  key={feat.title}
                  className="rounded-2xl bg-[#EEF3F9] p-5 border border-[#DCE4EE]"
                >
                  {idx === 0 && (
                    <Stethoscope className="w-8 h-8 text-[#0E253F] mb-3" strokeWidth={1.6} />
                  )}
                  {idx === 1 && (
                    <ShieldCheck className="w-8 h-8 text-[#0E253F] mb-3" strokeWidth={1.6} />
                  )}
                  {idx === 2 && (
                    <Award className="w-8 h-8 text-[#0E253F] mb-3" strokeWidth={1.6} />
                  )}
                  <p className="text-[18px] font-semibold text-[#0E253F]">
                    {feat.title}
                  </p>
                  <p className="mt-1 text-[16px] text-[#1E2E42]">{feat.desc}</p>
                </div>
              ))}
            </div>
            <ModalBookFooter
              bookLabel={m.bookConsultation}
              whatsappLabel={content.bookNowWhatsapp}
              whatsappText={content.whatsappMessage}
              onBook={() => onBookService(allBookingChoices[0].value)}
            />
          </div>
        )}

        {modal.type === 'service' && (
          <div className="space-y-5">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#DCE4EE] bg-[#EEF3F9]">
              <Image
                src={getServiceImage(modal.service.icon)}
                alt={modal.service.title}
                fill
                sizes="(max-width: 768px) 92vw, 640px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>
            <p className="text-[18px] text-[#1E2E42] leading-relaxed">
              {modal.service.summary}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] px-4 sm:px-5 py-3.5 text-[15.5px] sm:text-[17px] text-[#0E253F]">
              <Calendar className="w-5 h-5 shrink-0" />
              <span className="font-semibold">{m.typicalDuration}</span>
              <span className="tabular-nums">{modal.service.duration}</span>
            </div>
            <ul className="space-y-3">
              {modal.service.highlights.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-3 text-[17px] text-[#1E2E42]"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#0E253F] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <ModalBookFooter
              bookLabel={`${m.bookServicePrefix} ${modal.service.title}`}
              whatsappLabel={content.bookNowWhatsapp}
              whatsappText={`${content.whatsappMessage} (${modal.service.title})`}
              onBook={() => onBookService(modal.service.title)}
            />
          </div>
        )}

        {modal.type === 'pricing' && (
          <div className="space-y-5">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#DCE4EE] bg-[#EEF3F9]">
              <Image
                src={getPricingImage(modal.plan.id)}
                alt={modal.plan.serviceTitle}
                fill
                sizes="(max-width: 768px) 92vw, 640px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-2">
                <span className="text-[38px] font-bold text-[#0E253F] tabular-nums leading-none">
                  {modal.plan.price}
                </span>
                <span className="text-[17px] font-medium text-[#3A4D63]">
                  / {modal.plan.unit}
                </span>
              </div>
              {modal.plan.badge && (
                <span className="px-4 py-1 rounded-full bg-[#0E253F] text-white text-[14px] font-bold">
                  {modal.plan.badge}
                </span>
              )}
            </div>

            <p className="text-[18px] text-[#1E2E42] leading-relaxed">
              {modal.plan.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] px-4 py-3 text-[15px] sm:text-[16px] text-[#0E253F]">
                <Clock className="w-5 h-5 shrink-0" />
                <span className="font-semibold">{m.typicalDuration}</span>
                <span>{modal.plan.duration}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] px-4 py-3 text-[15px] sm:text-[16px] text-[#0E253F]">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span className="font-semibold">{m.warrantyLabel}</span>
                <span>{modal.plan.warranty}</span>
              </div>
            </div>

            <div>
              <p className="text-[16px] font-bold text-[#0E253F] mb-2.5">
                {content.pricingIncludedLabel}
              </p>
              <ul className="space-y-2.5">
                {modal.plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-[17px] text-[#1E2E42]"
                  >
                    <CheckCircle2 className="w-5.5 h-5.5 text-[#0E253F] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ModalBookFooter
              bookLabel={`${m.bookServicePrefix} — ${modal.plan.price}`}
              whatsappLabel={content.bookNowWhatsapp}
              whatsappText={`${content.whatsappMessage} (${modal.plan.serviceTitle} - ${modal.plan.price})`}
              onBook={() => onBookService(`${modal.plan.serviceTitle} (${modal.plan.price})`)}
            />
          </div>
        )}

        {modal.type === 'doctor' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 sm:gap-5 items-center">
              <div className="relative aspect-square w-full max-w-[164px] mx-auto sm:max-w-none sm:mx-0 rounded-2xl overflow-hidden border border-[#DCE4EE] bg-[#EEF3F9]">
                <Image
                  src={getSpecialistImage(modal.doctor.id)}
                  alt={modal.doctor.name}
                  fill
                  sizes="180px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
              <div className="text-center sm:text-start">
                <p className="text-[16px] sm:text-[18px] font-semibold text-[#3A4D63]">
                  {modal.doctor.role}
                </p>
                <p className="mt-2 sm:mt-2.5 text-[15.5px] sm:text-[17.5px] leading-[1.58] text-[#1E2E42]">
                  {modal.doctor.bio}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div className="rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] p-3 sm:p-4">
                <span className="inline-flex items-center gap-2 text-[13.5px] sm:text-[14.5px] font-bold text-[#3A4D63]">
                  <Award className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  {m.doctorCredentials}
                </span>
                <p className="mt-1 text-[15px] sm:text-[16.5px] font-semibold text-[#0E253F]">
                  {modal.doctor.credentials}
                </p>
              </div>
              <div className="rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] p-3 sm:p-4">
                <span className="inline-flex items-center gap-2 text-[13.5px] sm:text-[14.5px] font-bold text-[#3A4D63]">
                  <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  {m.doctorExperience}
                </span>
                <p className="mt-1 text-[15px] sm:text-[16.5px] font-semibold text-[#0E253F]">
                  {modal.doctor.experience}
                </p>
              </div>
              <div className="rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] p-3 sm:p-4">
                <span className="inline-flex items-center gap-2 text-[13.5px] sm:text-[14.5px] font-bold text-[#3A4D63]">
                  <Globe className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  {m.doctorLanguages}
                </span>
                <p className="mt-1 text-[15px] sm:text-[16.5px] font-semibold text-[#0E253F]">
                  {modal.doctor.languages}
                </p>
              </div>
              <div className="rounded-xl bg-[#EEF3F9] border border-[#DCE4EE] p-3 sm:p-4">
                <span className="inline-flex items-center gap-2 text-[13.5px] sm:text-[14.5px] font-bold text-[#3A4D63]">
                  <Clock className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  {m.doctorAvailability}
                </span>
                <p className="mt-1 text-[15px] sm:text-[16.5px] font-semibold text-[#0E253F]">
                  {modal.doctor.availability}
                </p>
              </div>
            </div>
            <ModalBookFooter
              bookLabel={m.bookWithDoctor(modal.doctor.name)}
              whatsappLabel={content.bookNowWhatsapp}
              whatsappText={`${content.whatsappMessage} (${modal.doctor.name})`}
              onBook={() => onBookService(allBookingChoices[0].value, modal.doctor.name)}
            />
          </div>
        )}

        {modal.type === 'results' && (
          <div className="rounded-2xl overflow-hidden border border-[#DCE4EE]">
            <ResultsShowcase content={content} />
          </div>
        )}
      </div>
    </>
  );
}
