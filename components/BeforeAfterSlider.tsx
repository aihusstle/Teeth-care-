'use client';

import { useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CLINIC_IMAGES } from '@/lib/clinic-images';

interface BeforeAfterSliderProps {
  image?: StaticImageData;
  alt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeFilterClass?: string;
  isAr?: boolean;
}

export function BeforeAfterSlider({
  image = CLINIC_IMAGES.resultsSmile,
  alt = 'Dental smile transformation',
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeFilterClass = 'sepia-[0.38] saturate-[1.18] brightness-[0.87] contrast-[0.93]',
  isAr = false,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(84, Math.max(16, raw));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(16, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(84, prev + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="slider"
      aria-label={
        isAr ? `مقارنة قبل وبعد: ${alt}` : `Before and after comparison: ${alt}`
      }
      aria-valuemin={16}
      aria-valuemax={84}
      aria-valuenow={Math.round(position)}
      className="relative w-full h-full select-none overflow-hidden cursor-ew-resize touch-none bg-[#EEF3F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E253F]"
    >
      {/* Right (After) Full Background — Crisp Luminous Smile */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={image}
          alt={`${alt} - ${afterLabel}`}
          fill
          quality={75}
          decoding="async"
          sizes="(max-width: 768px) 100vw, 58vw"
          referrerPolicy="no-referrer"
          draggable={false}
          className="object-cover object-center brightness-[1.06] contrast-[1.06] saturate-[1.04]"
        />
        <span className="absolute bottom-3.5 right-4 px-4 py-1 rounded-full bg-[#0E253F]/88 text-white text-[clamp(13.5px,1.1vw,16.5px)] font-semibold pointer-events-none whitespace-nowrap">
          {afterLabel}
        </span>
      </div>

      {/* Left (Before) Clipped Layer — Realistic Pre-Treatment Tone for 100% Pixel-Aligned Split */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={image}
          alt={`${alt} - ${beforeLabel}`}
          fill
          quality={75}
          decoding="async"
          sizes="(max-width: 768px) 100vw, 58vw"
          referrerPolicy="no-referrer"
          draggable={false}
          className={`object-cover object-center ${beforeFilterClass}`}
        />
        <span className="absolute bottom-3.5 left-4 px-4 py-1 rounded-full bg-[#241E1A]/85 text-white text-[clamp(13.5px,1.1vw,16.5px)] font-semibold pointer-events-none whitespace-nowrap">
          {beforeLabel}
        </span>
      </div>

      {/* Vertical Split Divider Line */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 w-[3px] bg-white shadow-[0_0_12px_rgba(14,37,63,0.3)]"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      />

      {/* Center Circular Handle (< >) */}
      <div
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-[#0E253F]/15 shadow-[0_6px_20px_rgba(14,37,63,0.22)] text-[#0E253F]"
        style={{ left: `${position}%` }}
      >
        <ChevronLeft className="w-5 h-5 -mr-0.5" strokeWidth={2.2} />
        <ChevronRight className="w-5 h-5 -ml-0.5" strokeWidth={2.2} />
      </div>
    </div>
  );
}
