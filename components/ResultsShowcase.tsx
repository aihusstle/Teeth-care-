'use client';

import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SiteContent } from '@/lib/translations';
import { getResultCaseImage } from '@/lib/clinic-images';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ResultsShowcaseProps {
  content: SiteContent;
  compact?: boolean;
  onIndexChange?: (idx: number) => void;
}

const CASE_BEFORE_FILTERS: Record<string, string> = {
  'case-1': 'sepia-[0.38] saturate-[1.18] brightness-[0.87] contrast-[0.93]',
  'case-2': 'sepia-[0.44] saturate-[1.24] brightness-[0.85] contrast-[0.92]',
  'case-3': 'sepia-[0.3] saturate-[1.08] brightness-[0.88] contrast-[0.95]',
  'case-4': 'sepia-[0.4] saturate-[1.16] brightness-[0.86] contrast-[0.94]',
  'case-5': 'sepia-[0.34] saturate-[1.12] brightness-[0.88] contrast-[0.95]',
};

export function ResultsShowcase({
  content,
  compact = false,
}: ResultsShowcaseProps) {
  const cases = content.resultCases;
  const isAr = content.switchLabel === 'EN';
  const [caseIndex, setCaseIndex] = useState(0);
  const swipeStartX = useRef<number | null>(null);

  const activeCase = cases[caseIndex];

  const handlePrev = () => {
    setCaseIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  const handleNext = () => {
    setCaseIndex((prev) => (prev + 1) % cases.length);
  };

  const onBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const onBarPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    const isRtl =
      typeof window !== 'undefined' &&
      window.getComputedStyle(e.currentTarget).direction === 'rtl';
    if (Math.abs(dx) > 40) {
      if (dx < 0) {
        if (isRtl) handlePrev();
        else handleNext();
      } else {
        if (isRtl) handleNext();
        else handlePrev();
      }
    }
  };

  const onBarPointerCancel = () => {
    swipeStartX.current = null;
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Main Before/After Frame with Side Navigation Arrows */}
      <div
        className={`relative w-full overflow-hidden bg-[#EEF3F9] ${
          compact ? 'h-[260px]' : 'flex-1 min-h-[285px]'
        }`}
        dir="ltr"
      >
        <BeforeAfterSlider
          key={activeCase.id}
          image={getResultCaseImage(activeCase.id)}
          alt={activeCase.title}
          beforeLabel={content.beforeLabel}
          afterLabel={content.afterLabel}
          beforeFilterClass={CASE_BEFORE_FILTERS[activeCase.id]}
          isAr={isAr}
        />

        {/* Floating Edge Arrows to Flip Between the 5 Real Cases */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label={isAr ? 'الحالة السابقة' : 'Previous transformation case'}
          className="absolute top-1/2 left-3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/92 backdrop-blur-sm border border-[#0E253F]/15 text-[#0E253F] shadow-md hover:bg-white hover:scale-105 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label={isAr ? 'الحالة التالية' : 'Next transformation case'}
          className="absolute top-1/2 right-3 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/92 backdrop-blur-sm border border-[#0E253F]/15 text-[#0E253F] shadow-md hover:bg-white hover:scale-105 transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2.2} />
        </button>

        {/* Top-Right Case Counter */}
        <span className="absolute top-3.5 right-4 z-20 px-3 py-1 rounded-full bg-[#0E253F]/78 backdrop-blur-sm text-white text-[13px] font-bold tabular-nums pointer-events-none">
          {caseIndex + 1} / {cases.length}
        </span>
      </div>

      {/* Swipeable Case Info & Dots Bar */}
      <div
        onPointerDown={onBarPointerDown}
        onPointerUp={onBarPointerUp}
        onPointerCancel={onBarPointerCancel}
        onPointerLeave={onBarPointerCancel}
        className={`flex items-center justify-between gap-3 bg-white border-t border-[#DCE4EE] select-none touch-pan-y cursor-grab active:cursor-grabbing ${
          compact ? 'px-4 py-3.5 flex-col items-center text-center' : 'px-5 py-3.5'
        }`}
      >
        <div className={compact ? 'text-center' : 'min-w-0'}>
          <p className="font-serif text-[16.5px] sm:text-[18.5px] font-semibold text-[#0E253F] truncate">
            {activeCase.title}
          </p>
          <p className="text-[14px] sm:text-[15.5px] font-medium text-[#1E2E42] mt-0.5 truncate">
            {activeCase.treatment} · {activeCase.duration}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {cases.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseIndex(idx)}
              aria-label={
                isAr ? `عرض الحالة ${idx + 1}: ${c.title}` : `View case ${idx + 1}: ${c.title}`
              }
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === caseIndex ? 'w-7 bg-[#0E253F]' : 'w-2.5 bg-[#0E253F]/25'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
