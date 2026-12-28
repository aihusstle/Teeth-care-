'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import type { PricingPlan, SiteContent } from '@/lib/translations';
import { getPricingImage } from '@/lib/clinic-images';
import { LinedKicker } from './LinedKicker';

interface PricingSliderProps {
  content: SiteContent;
  id: string;
  compact?: boolean;
  onSelectPlan: (plan: PricingPlan) => void;
  onBookPlan: (plan: PricingPlan) => void;
  activeKey?: string | null;
  onSelectKey?: (key: string) => void;
}

export function PricingSlider({
  content,
  id,
  compact = false,
  onSelectPlan,
  onBookPlan,
  activeKey = null,
  onSelectKey,
}: PricingSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScroll: 0, moved: false });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const plans = content.pricingPlans;
  const isAr = content.switchLabel === 'EN';

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(plans.length - 1, index));
    const card = track.children[bounded] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: 'smooth',
        inline: compact ? 'center' : 'start',
        block: 'nearest',
      });
    }
    setActiveIndex(bounded);
  };

  const scrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track) return;
      const isRtl = window.getComputedStyle(track).direction === 'rtl';
      const children = Array.from(track.children) as HTMLElement[];
      const trackRect = track.getBoundingClientRect();
      const trackAnchor = compact
        ? trackRect.left + trackRect.width / 2
        : isRtl
          ? trackRect.right
          : trackRect.left;
      let closest = 0;
      let minDiff = Infinity;
      children.forEach((child, idx) => {
        const rect = child.getBoundingClientRect();
        const childAnchor = compact
          ? rect.left + rect.width / 2
          : isRtl
            ? rect.right
            : rect.left;
        const diff = Math.abs(childAnchor - trackAnchor);
        if (diff < minDiff) {
          minDiff = diff;
          closest = idx;
        }
      });
      setActiveIndex((prev) => (prev === closest ? prev : closest));
    });
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if ((e.target as HTMLElement).closest('button')) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    const track = trackRef.current;
    if (!st.active || !track) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 6) {
      if (!st.moved) {
        st.moved = true;
        try {
          track.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if browser rejects capture
        }
      }
    }
    if (st.moved) {
      e.preventDefault();
      track.scrollLeft = st.startScroll - dx;
    }
  };

  const endTrackDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active) return;
    const track = trackRef.current;
    if (e && track) {
      try {
        if (track.hasPointerCapture(e.pointerId)) {
          track.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if not captured
      }
    }
    st.active = false;
    setIsDragging(false);
    if (st.moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    }
  };

  return (
    <section
      id={id}
      className={`cv-auto w-full bg-[#F6F9FC] border-y border-[#E5ECF4] ${
        compact
          ? 'py-10 scroll-mt-[66px]'
          : 'py-[clamp(48px,4.8vw,74px)] px-[4%] scroll-mt-[84px]'
      }`}
    >
      {/* Centered Header (Matches All Other Section Headings) */}
      <div
        className={`flex flex-col items-center text-center ${
          compact ? 'mb-5 px-4' : 'mb-10'
        }`}
      >
        <LinedKicker align="center">
          {content.pricingKicker}
        </LinedKicker>
        <h2
          className={`mt-2 font-serif font-medium text-[#0E253F] leading-[1.15] ${
            compact ? 'text-[clamp(26px,7.5vw,32px)] font-semibold' : 'text-[clamp(32px,3.2vw,48px)]'
          }`}
        >
          {content.pricingHeading}
        </h2>
        <p
          className={`mt-2 text-[#1E2E42] mx-auto ${
            compact
              ? 'text-[15.5px] font-medium max-w-sm'
              : 'text-[clamp(17px,1.35vw,20px)] max-w-2xl'
          }`}
        >
          {content.pricingSub}
        </p>
      </div>

      {/* 5-Card Interactive Slider Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handleTrackPointerMove}
        onPointerUp={endTrackDrag}
        onPointerLeave={endTrackDrag}
        onPointerCancel={endTrackDrag}
        className={`flex overflow-x-auto pt-3 pb-6 select-none ${
          isDragging
            ? 'cursor-grabbing'
            : 'snap-x snap-mandatory scroll-smooth cursor-grab'
        } ${
          compact
            ? 'gap-3.5 px-[calc(50%-min(39vw,150px))] sm:px-[calc(50%-min(39vw,160px))]'
            : 'gap-6 px-2'
        }`}
        style={{ scrollbarWidth: 'thin' }}
      >
        {plans.map((plan) => {
          const isCardActive = activeKey === `pricing-${plan.id}`;
          return (
          <article
            key={plan.id}
            onClick={() => {
              if (dragRef.current.moved) return;
              onSelectKey?.(`pricing-${plan.id}`);
              onSelectPlan(plan);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectKey?.(`pricing-${plan.id}`);
                onSelectPlan(plan);
              }
            }}
            className={`group shrink-0 flex flex-col bg-white border transition-all overflow-hidden cursor-pointer ${
              isCardActive
                ? 'neon-active'
                : 'border-[#DCE4EE] hover:border-[#0E253F]/40'
            } ${
              compact
                ? 'snap-center rounded-2xl w-[78vw] max-w-[300px] sm:max-w-[320px]'
                : 'snap-start rounded-3xl w-[calc((100%-3rem)/3)] min-w-[320px] max-w-[440px]'
            }`}
          >
            {/* Top Ultra-Cinematic Service Photo for Every Price Card */}
            <div
              className={`relative w-full overflow-hidden bg-[#EAF1F8] border-b border-[#DCE4EE] ${
                compact ? 'aspect-[16/10] max-h-[175px]' : 'aspect-[16/10]'
              }`}
            >
              <Image
                src={getPricingImage(plan.id)}
                alt={plan.serviceTitle}
                fill
                draggable={false}
                sizes={compact ? '320px' : '(max-width: 1280px) 34vw, 440px'}
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05] pointer-events-none"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E253F]/18 via-transparent to-transparent"
                aria-hidden="true"
              />
              {plan.badge && (
                <span className={`absolute top-2.5 start-2.5 rounded-full bg-[#0E253F]/92 text-white font-bold tracking-wide rtl:tracking-normal whitespace-nowrap shadow-sm ${
                  compact ? 'px-2.5 py-0.5 text-[11.5px]' : 'px-3.5 py-1 text-[13.5px]'
                }`}>
                  {plan.badge}
                </span>
              )}
            </div>

            {/* Card Content: Concise on mobile; full info inside modal when tapped */}
            {compact ? (
              <div className="flex flex-col flex-1 p-4">
                <h3 className="font-serif text-[18px] font-semibold text-[#0E253F] leading-snug line-clamp-2 min-h-[2.5rem]">
                  {plan.serviceTitle}
                </h3>

                <div className="mt-2 flex items-baseline flex-wrap gap-1.5">
                  <span className="text-[24px] font-bold text-[#0E253F] tabular-nums leading-none">
                    {plan.price}
                  </span>
                  <span className="text-[13px] font-medium text-[#3A4D63]">
                    / {plan.unit}
                  </span>
                </div>

                <p className="mt-2 text-[13.5px] leading-[1.45] text-[#1E2E42] line-clamp-2 flex-1">
                  {plan.summary}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectKey?.(`pricing-book-${plan.id}`);
                    onBookPlan(plan);
                  }}
                  className={`mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-[#0E253F] text-white text-[13.5px] font-semibold border border-transparent neon-book-pulse whitespace-nowrap cursor-pointer ${
                    activeKey === `pricing-book-${plan.id}` ? 'neon-active' : ''
                  }`}
                >
                  {content.bookBtn}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={2.2} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-serif text-[23px] font-semibold text-[#0E253F] leading-snug">
                  {plan.serviceTitle}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-[36px] font-bold text-[#0E253F] tabular-nums leading-none">
                    {plan.price}
                  </span>
                  <span className="text-[16.5px] font-semibold text-[#1E2E42]">
                    / {plan.unit}
                  </span>
                </div>

                <p className="mt-3 text-[17px] font-medium leading-[1.54] text-[#1E2E42]">
                  {plan.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15.5px] font-semibold text-[#0E253F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4.5 h-4.5 shrink-0" />
                    {plan.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#1E2E42]">
                    <ShieldCheck className="w-4.5 h-4.5 shrink-0" />
                    {plan.warranty}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E8EEF5] flex-1">
                  <p className="text-[15.5px] font-bold text-[#0E253F] mb-2.5">
                    {content.pricingIncludedLabel}
                  </p>
                  <ul className="space-y-2">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[16px] font-medium text-[#1E2E42] leading-snug"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#0E253F] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectKey?.(`pricing-book-${plan.id}`);
                    onBookPlan(plan);
                  }}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-[#0E253F] text-white text-[16.5px] font-semibold border border-transparent neon-book-pulse hover:bg-[#173558] transition-colors whitespace-nowrap cursor-pointer ${
                    activeKey === `pricing-book-${plan.id}` ? 'neon-active' : ''
                  }`}
                >
                  {content.bookBtn}
                  <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
                </button>
              </div>
            )}
          </article>
          );
        })}
      </div>

      {/* Bottom Navigation Arrows + Pagination Dots */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => scrollToCard(activeIndex - 1)}
          aria-label={isAr ? 'الباقة السابقة' : 'Previous pricing plan'}
          className={`flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors cursor-pointer ${
            compact ? 'w-10 h-10' : 'w-12 h-12'
          }`}
        >
          <ArrowLeft className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
        </button>

        <div className="flex items-center gap-2.5">
          {plans.map((plan, idx) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={
                isAr
                  ? `عرض باقة ${idx + 1}: ${plan.serviceTitle}`
                  : `View pricing card ${idx + 1}: ${plan.serviceTitle}`
              }
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#0E253F]' : 'w-2.5 bg-[#0E253F]/25'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToCard(activeIndex + 1)}
          aria-label={isAr ? 'الباقة التالية' : 'Next pricing plan'}
          className={`flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 transition-colors cursor-pointer ${
            compact ? 'w-10 h-10' : 'w-12 h-12'
          }`}
        >
          <ArrowRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}
