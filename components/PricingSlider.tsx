'use client';

import { useRef, useState } from 'react';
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
  const [activeIndex, setActiveIndex] = useState(0);
  const plans = content.pricingPlans;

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

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    const trackRect = track.getBoundingClientRect();
    const trackAnchor = compact
      ? trackRect.left + trackRect.width / 2
      : trackRect.left;
    let closest = 0;
    let minDiff = Infinity;
    children.forEach((child, idx) => {
      const rect = child.getBoundingClientRect();
      const childAnchor = compact
        ? rect.left + rect.width / 2
        : rect.left;
      const diff = Math.abs(childAnchor - trackAnchor);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  return (
    <section
      id={id}
      className={`w-full bg-[#F6F9FC] border-y border-[#E5ECF4] ${
        compact ? 'py-10' : 'py-[clamp(48px,4.8vw,74px)] px-[4%]'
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
            compact ? 'text-[30px] font-semibold' : 'text-[clamp(32px,3.2vw,48px)]'
          }`}
        >
          {content.pricingHeading}
        </h2>
        <p
          className={`mt-2 text-[#1E2E42] mx-auto ${
            compact
              ? 'text-[16px] font-medium max-w-sm'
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
        className={`flex overflow-x-auto snap-x snap-mandatory scroll-smooth pt-3 pb-6 ${
          compact ? 'gap-3.5 px-[calc(50%-min(32vw,119px))]' : 'gap-6 px-2'
        }`}
        style={{ scrollbarWidth: 'thin' }}
      >
        {plans.map((plan) => {
          const isCardActive = activeKey === `pricing-${plan.id}`;
          return (
          <article
            key={plan.id}
            onClick={() => {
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
                ? 'snap-center rounded-2xl w-[64vw] max-w-[238px]'
                : 'snap-start rounded-3xl w-[calc((100%-3rem)/3)] min-w-[320px] max-w-[440px]'
            }`}
          >
            {/* Top Ultra-Cinematic Service Photo for Every Price Card */}
            <div
              className={`relative w-full overflow-hidden bg-[#EAF1F8] border-b border-[#DCE4EE] ${
                compact ? 'h-[112px]' : 'aspect-[16/10]'
              }`}
            >
              <Image
                src={getPricingImage(plan.id)}
                alt={plan.serviceTitle}
                fill
                sizes={compact ? '238px' : '(max-width: 1280px) 34vw, 440px'}
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E253F]/18 via-transparent to-transparent"
                aria-hidden="true"
              />
              {plan.badge && (
                <span className={`absolute top-2.5 start-2.5 rounded-full bg-[#0E253F]/90 backdrop-blur-sm text-white font-bold tracking-wide whitespace-nowrap shadow-sm ${
                  compact ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-0.5 text-[12.5px]'
                }`}>
                  {plan.badge}
                </span>
              )}
            </div>

            {/* Card Content: Short & concise on mobile; full info inside modal when tapped */}
            {compact ? (
              <div className="flex flex-col p-3">
                <h3 className="font-serif text-[16.5px] font-semibold text-[#0E253F] leading-snug truncate">
                  {plan.serviceTitle}
                </h3>

                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-[22px] font-bold text-[#0E253F] tabular-nums leading-none">
                    {plan.price}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#3A4D63]">
                    / {plan.unit}
                  </span>
                </div>

                <p className="mt-1.5 text-[12.5px] leading-[1.4] text-[#1E2E42] line-clamp-2">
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
                  <span className="text-[16px] font-medium text-[#3A4D63]">
                    / {plan.unit}
                  </span>
                </div>

                <p className="mt-3 text-[16.5px] leading-[1.52] text-[#1E2E42]">
                  {plan.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] font-semibold text-[#0E253F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4.5 h-4.5 shrink-0" />
                    {plan.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#3A4D63]">
                    <ShieldCheck className="w-4.5 h-4.5 shrink-0" />
                    {plan.warranty}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E8EEF5] flex-1">
                  <p className="text-[14.5px] font-bold text-[#0E253F] mb-2.5">
                    {content.pricingIncludedLabel}
                  </p>
                  <ul className="space-y-2">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[15.5px] text-[#1E2E42] leading-snug"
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
          aria-label="Previous pricing plan"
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
              aria-label={`View pricing card ${idx + 1}: ${plan.serviceTitle}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#0E253F]' : 'w-2.5 bg-[#0E253F]/25'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToCard(activeIndex + 1)}
          aria-label="Next pricing plan"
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
