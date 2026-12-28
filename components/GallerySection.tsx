'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react';
import { GALLERY_MEDIA } from '@/lib/clinic-images';
import type { SiteContent } from '@/lib/translations';
import { LinedKicker } from './LinedKicker';

interface GallerySectionProps {
  id: string;
  content: SiteContent;
  compact?: boolean;
  onOpenImage: (index: number) => void;
  activeKey?: string | null;
  onSelectKey?: (key: string) => void;
}

export function GallerySection({
  id,
  content,
  compact = false,
  onOpenImage,
  activeKey = null,
  onSelectKey,
}: GallerySectionProps) {
  const items = content.galleryItems;
  const isAr = content.switchLabel === 'EN';
  const [paused, setPaused] = useState(false);

  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
    moved: boolean;
    target: HTMLDivElement | null;
  }>({ active: false, startX: 0, startScroll: 0, moved: false, target: null });

  const rowOne = GALLERY_MEDIA.map((media, originalIdx) => ({
    media,
    meta: items[originalIdx],
    originalIdx,
  }));
  const rowTwo = [...rowOne].reverse();

  const handleTogglePause = () => {
    setPaused((prev) => !prev);
  };

  const scrollRows = (direction: -1 | 1) => {
    const step = compact ? 235 : 385;
    [row1Ref.current, row2Ref.current].forEach((el, idx) => {
      if (!el) return;
      const delta = idx === 0 ? direction * step : -direction * step;
      el.scrollBy({ left: delta, behavior: 'smooth' });
    });
  };

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: target.scrollLeft,
      moved: false,
      target,
    };
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active || !st.target) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 8) {
      st.moved = true;
      if (!paused) {
        setPaused(true);
        st.startScroll = st.target.scrollLeft;
        st.startX = e.clientX;
      }
    }
    if (e.pointerType !== 'touch' && st.moved) {
      st.target.scrollLeft = st.startScroll - (e.clientX - st.startX);
    }
  };

  const endDrag = () => {
    const st = dragStateRef.current;
    st.active = false;
    st.target = null;
    if (st.moved) {
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 60);
    }
  };

  const handleCardClick = (originalIdx: number, mediaId: string) => {
    if (dragStateRef.current.moved) return;
    onSelectKey?.(`gallery-${mediaId}`);
    onOpenImage(originalIdx);
  };

  const cardsRowOne = paused ? rowOne : [...rowOne, ...rowOne];
  const cardsRowTwo = paused ? rowTwo : [...rowTwo, ...rowTwo];

  return (
    <section
      id={id}
      className={`cv-auto relative w-full overflow-hidden bg-white text-[#0E253F] ${
        compact ? 'py-11 scroll-mt-[66px]' : 'py-[clamp(52px,5vw,82px)] scroll-mt-[84px]'
      }`}
    >
      {/* Centered Header on Crisp White Surface (Matches All Other Sections) */}
      <div
        className={`flex flex-col items-center text-center px-4 ${
          compact ? 'mb-6' : 'mb-9'
        }`}
      >
        <LinedKicker align="center">{content.galleryKicker}</LinedKicker>
        <h2
          className={`mt-2.5 font-serif font-medium text-[#0E253F] leading-[1.14] ${
            compact ? 'text-[clamp(26px,7.5vw,32px)] font-semibold' : 'text-[clamp(34px,3.4vw,52px)]'
          }`}
        >
          {content.galleryHeading}
        </h2>
        <p
          className={`mt-2 text-[#1E2E42] mx-auto ${
            compact
              ? 'text-[15.5px] max-w-sm'
              : 'text-[clamp(17px,1.35vw,20px)] max-w-2xl'
          }`}
        >
          {content.gallerySub}
        </p>
      </div>

      {/* Two Deep Midnight-Navy Ribbon Strips Separated by a Crisp White Band */}
      <div className={paused ? 'gallery-paused' : ''} dir="ltr">
        {/* STRIP 1 — Deep Navy Band */}
        <div
          className={`relative w-full bg-[#0A1E36] ${
            compact ? 'py-3' : 'py-6'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(420px circle at 18% 50%, rgba(58, 141, 255, 0.2), transparent 70%)',
          }}
        >
          {!paused && (
            <>
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
                  compact ? 'w-10' : 'w-[8%]'
                }`}
                aria-hidden="true"
              />
              <div
                className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
                  compact ? 'w-10' : 'w-[8%]'
                }`}
                aria-hidden="true"
              />
            </>
          )}

          <div
            ref={row1Ref}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onPointerCancel={endDrag}
            style={paused ? { scrollbarWidth: 'thin' } : undefined}
            className={`gallery-row group/row select-none touch-pan-y cursor-grab active:cursor-grabbing ${
              paused
                ? 'overflow-x-auto snap-x snap-mandatory px-4 sm:px-[4%]'
                : 'overflow-hidden'
            }`}
          >
            <div
              className={`${paused ? '' : 'gallery-track-left'} flex w-max py-2 ${
                compact ? 'gap-2.5 px-2' : 'gap-6 px-3'
              }`}
            >
              {cardsRowOne.map(({ media, meta, originalIdx }, dupIdx) => {
                const isActive = activeKey === `gallery-${media.id}`;
                return (
                <button
                  key={`r1-${media.id}-${dupIdx}`}
                  type="button"
                  onClick={() => handleCardClick(originalIdx, media.id)}
                  className={`gallery-card group relative shrink-0 aspect-[4/3] overflow-hidden border bg-white/5 text-start cursor-pointer transition-all duration-300 ease-out snap-start ${
                    isActive
                      ? 'neon-active-dark z-20'
                      : 'border-white/15'
                  } ${
                    compact
                      ? 'w-[clamp(185px,48vw,270px)] rounded-xl active:scale-[0.98]'
                      : 'w-[clamp(320px,26.5vw,400px)] rounded-2xl shadow-[0_12px_28px_rgba(0,0,0,0.28)] hover:scale-[1.04] hover:-translate-y-1 hover:border-[#9CC9FF]/80 hover:z-30'
                  }`}
                >
                  <Image
                    src={media.src}
                    alt={meta?.title || 'Clinic gallery'}
                    fill
                    loading="lazy"
                    draggable={false}
                    quality={75}
                    sizes={compact ? '270px' : '400px'}
                    referrerPolicy="no-referrer"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />

                  {!compact && (
                    <span
                      className="gallery-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061425]/85 via-[#061425]/15 to-transparent" />

                  {!compact && (
                    <span className="absolute top-3.5 end-3.5 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#0A1E36] opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                      <Expand className="w-4.5 h-4.5" strokeWidth={2.2} />
                    </span>
                  )}

                  <div
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={`absolute inset-x-2.5 text-start ${
                      compact ? 'bottom-2.5' : 'bottom-4 inset-x-4'
                    }`}
                  >
                    <p
                      className={`font-serif font-semibold text-white leading-snug truncate ${
                        compact ? 'text-[13px] sm:text-[14.5px]' : 'text-[clamp(18px,1.4vw,21px)]'
                      }`}
                    >
                      {meta?.title}
                    </p>
                    {!compact && (
                      <p className="mt-0.5 text-[15px] font-medium text-white/95 truncate">
                        {meta?.caption}
                      </p>
                    )}
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Crisp Pure White Band Dividing the Two Navy Strips */}
        <div
          className={`w-full bg-white ${compact ? 'h-4' : 'h-6'}`}
          aria-hidden="true"
        />

        {/* STRIP 2 — Counter-Scrolling Deep Navy Band */}
        <div
          className={`relative w-full bg-[#0A1E36] ${
            compact ? 'py-3' : 'py-6'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(460px circle at 84% 50%, rgba(126, 200, 255, 0.18), transparent 72%)',
          }}
        >
          {!paused && (
            <>
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
                  compact ? 'w-10' : 'w-[8%]'
                }`}
                aria-hidden="true"
              />
              <div
                className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
                  compact ? 'w-10' : 'w-[8%]'
                }`}
                aria-hidden="true"
              />
            </>
          )}

          <div
            ref={row2Ref}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onPointerCancel={endDrag}
            style={paused ? { scrollbarWidth: 'thin' } : undefined}
            className={`gallery-row group/row select-none touch-pan-y cursor-grab active:cursor-grabbing ${
              paused
                ? 'overflow-x-auto snap-x snap-mandatory px-4 sm:px-[4%]'
                : 'overflow-hidden'
            }`}
          >
            <div
              className={`${paused ? '' : 'gallery-track-right'} flex w-max py-2 ${
                compact ? 'gap-2.5 px-2' : 'gap-6 px-3'
              }`}
            >
              {cardsRowTwo.map(({ media, meta, originalIdx }, dupIdx) => {
                const isActive = activeKey === `gallery-${media.id}`;
                return (
                <button
                  key={`r2-${media.id}-${dupIdx}`}
                  type="button"
                  onClick={() => handleCardClick(originalIdx, media.id)}
                  className={`gallery-card group relative shrink-0 aspect-[4/3] overflow-hidden border bg-white/5 text-start cursor-pointer transition-all duration-300 ease-out snap-start ${
                    isActive
                      ? 'neon-active-dark z-20'
                      : 'border-white/15'
                  } ${
                    compact
                      ? 'w-[clamp(185px,48vw,270px)] rounded-xl active:scale-[0.98]'
                      : 'w-[clamp(320px,26.5vw,400px)] rounded-2xl shadow-[0_12px_28px_rgba(0,0,0,0.28)] hover:scale-[1.04] hover:-translate-y-1 hover:border-[#9CC9FF]/80 hover:z-30'
                  }`}
                >
                  <Image
                    src={media.src}
                    alt={meta?.title || 'Clinic gallery'}
                    fill
                    loading="lazy"
                    draggable={false}
                    quality={75}
                    sizes={compact ? '270px' : '400px'}
                    referrerPolicy="no-referrer"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />

                  {!compact && (
                    <span
                      className="gallery-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061425]/85 via-[#061425]/15 to-transparent" />

                  {!compact && (
                    <span className="absolute top-3.5 end-3.5 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#0A1E36] opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                      <Expand className="w-4.5 h-4.5" strokeWidth={2.2} />
                    </span>
                  )}

                  <div
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={`absolute inset-x-2.5 text-start ${
                      compact ? 'bottom-2.5' : 'bottom-4 inset-x-4'
                    }`}
                  >
                    <p
                      className={`font-serif font-semibold text-white leading-snug truncate ${
                        compact ? 'text-[13px] sm:text-[14.5px]' : 'text-[clamp(18px,1.4vw,21px)]'
                      }`}
                    >
                      {meta?.title}
                    </p>
                    {!compact && (
                      <p className="mt-0.5 text-[15px] font-medium text-white/95 truncate">
                        {meta?.caption}
                      </p>
                    )}
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Centered Arrows + Play/Pause Control on Crisp White Surface */}
      <div className={`flex flex-col items-center ${compact ? 'mt-6' : 'mt-8'}`}>
        <div className="flex items-center justify-center gap-3.5" dir="ltr">
          <button
            type="button"
            onClick={() => {
              if (!paused) {
                setPaused(true);
                window.setTimeout(() => scrollRows(-1), 60);
              } else {
                scrollRows(-1);
              }
            }}
            aria-label={isAr ? 'التمرير لليسار' : 'Scroll gallery left'}
            className={`flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 active:scale-95 transition-all cursor-pointer ${
              compact ? 'w-10 h-10' : 'w-12 h-12'
            }`}
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.1} />
          </button>

          <button
            type="button"
            onClick={handleTogglePause}
            aria-label={
              isAr
                ? paused
                  ? 'تشغيل حركة المعرض'
                  : 'إيقاف حركة المعرض'
                : paused
                  ? 'Resume gallery motion'
                  : 'Pause gallery motion'
            }
            className={`inline-flex items-center gap-2 rounded-full bg-[#0E253F] text-white font-semibold hover:bg-[#173558] active:scale-[0.97] transition-all cursor-pointer shadow-sm ${
              compact ? 'px-5 py-2.5 text-[14.5px]' : 'px-6 py-3 text-[15.5px]'
            }`}
          >
            {paused ? (
              <Play className="w-4 h-4 fill-white" />
            ) : (
              <Pause className="w-4 h-4 fill-white" />
            )}
            <span className="whitespace-nowrap">
              {isAr ? (paused ? 'تشغيل' : 'إيقاف') : paused ? 'Play' : 'Pause'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!paused) {
                setPaused(true);
                window.setTimeout(() => scrollRows(1), 60);
              } else {
                scrollRows(1);
              }
            }}
            aria-label={isAr ? 'التمرير لليمين' : 'Scroll gallery right'}
            className={`flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 active:scale-95 transition-all cursor-pointer ${
              compact ? 'w-10 h-10' : 'w-12 h-12'
            }`}
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.1} />
          </button>
        </div>

        {paused && (
          <p className="mt-3 text-center text-[15px] font-medium text-[#1E2E42] px-4">
            {isAr
              ? 'اسحب باليد أو استخدم الأسهم للتنقل بين الصور'
              : 'Swipe, drag, or use the arrows to browse all photos'}
          </p>
        )}
      </div>
    </section>
  );
}
