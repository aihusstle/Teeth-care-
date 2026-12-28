'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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

function wrapOffset(val: number, half: number): number {
  if (half <= 0) return 0;
  const mod = val % half;
  return mod < 0 ? mod + half : mod;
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

  const sectionRef = useRef<HTMLElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  // Pure GPU compositor state (zero scrollLeft reads/writes, zero layout thrashing!)
  const pageVisibleRef = useRef(true);
  const halfWidthRef = useRef<[number, number]>([0, 0]);
  const posRef = useRef<[number, number]>([0, 0]);
  const velocityRef = useRef<[number, number]>([0, 0]);
  const targetOffsetRef = useRef<[number | null, number | null]>([null, null]);
  const pausedRef = useRef(false);

  const dragRef = useRef<{
    pending: boolean;
    active: boolean;
    rowIndex: -1 | 0 | 1;
    pointerId: number | null;
    startX: number;
    startY: number;
    startPos: number;
    lastX: number;
    lastTime: number;
    moved: boolean;
    target: HTMLDivElement | null;
  }>({
    pending: false,
    active: false,
    rowIndex: -1,
    pointerId: null,
    startX: 0,
    startY: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
    target: null,
  });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const rowOne = useMemo(
    () =>
      GALLERY_MEDIA.map((media, originalIdx) => ({
        media,
        meta: items[originalIdx],
        originalIdx,
      })),
    [items]
  );
  const rowTwo = useMemo(() => [...rowOne].reverse(), [rowOne]);

  // Always keep duplicated seamless tracks mounted so swiping never jumps
  const cardsRowOne = useMemo(() => [...rowOne, ...rowOne], [rowOne]);
  const cardsRowTwo = useMemo(() => [...rowTwo, ...rowTwo], [rowTwo]);

  const applyTransform = useCallback((rowIndex: 0 | 1) => {
    const el = rowIndex === 0 ? track1Ref.current : track2Ref.current;
    if (!el) return;
    el.style.transform = `translate3d(${(-posRef.current[rowIndex]).toFixed(2)}px, 0, 0)`;
  }, []);

  // Measure half-width ONLY on mount/resize via ResizeObserver (never inside rAF!)
  useEffect(() => {
    const measure = () => {
      const t1 = track1Ref.current;
      const t2 = track2Ref.current;
      if (t1) {
        const h1 = t1.scrollWidth / 2;
        if (h1 > 0) {
          halfWidthRef.current[0] = h1;
          posRef.current[0] = wrapOffset(posRef.current[0], h1);
          applyTransform(0);
        }
      }
      if (t2) {
        const h2 = t2.scrollWidth / 2;
        if (h2 > 0) {
          const wasZero = halfWidthRef.current[1] === 0;
          halfWidthRef.current[1] = h2;
          posRef.current[1] = wasZero
            ? h2 * 0.5
            : wrapOffset(posRef.current[1], h2);
          applyTransform(1);
        }
      }
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    if (track1Ref.current) ro.observe(track1Ref.current);
    if (track2Ref.current) ro.observe(track2Ref.current);
    return () => ro.disconnect();
  }, [applyTransform]);

  // Pause animation only when the browser tab itself is hidden
  useEffect(() => {
    const onVis = () => {
      pageVisibleRef.current = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Single lightweight GPU-only rAF loop (zero layout reads, zero scrollLeft writes!)
  // Keeps gliding continuously even while the user scrolls vertically through the site.
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();
    const baseSpeeds: [number, number] = compact ? [28, -24] : [36, -30]; // px/sec

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (pageVisibleRef.current) {
        const d = dragRef.current;

        for (let r = 0; r < 2; r++) {
          const idx = r as 0 | 1;
          const half = halfWidthRef.current[idx];
          if (half <= 0) continue;

          // Skip auto-update on the row actively held by user pointer/finger
          if (d.active && d.rowIndex === idx) continue;

          let changed = false;

          // 1) Smooth lerp when user clicks Prev/Next arrows
          const target = targetOffsetRef.current[idx];
          if (target !== null) {
            const diff = target - posRef.current[idx];
            if (Math.abs(diff) < 0.8) {
              posRef.current[idx] = wrapOffset(target, half);
              targetOffsetRef.current[idx] = null;
            } else {
              posRef.current[idx] += diff * Math.min(1, dt * 9.5);
            }
            changed = true;
          } else {
            // 2) Momentum decay after a light finger/mouse swipe
            const v = velocityRef.current[idx];
            if (Math.abs(v) > 4) {
              posRef.current[idx] = wrapOffset(posRef.current[idx] + v * dt, half);
              velocityRef.current[idx] = v * Math.pow(0.08, dt);
              changed = true;
            } else {
              velocityRef.current[idx] = 0;
            }

            // 3) Independent auto-glide when Play is active (never paused by page scroll or cursor passing over)
            if (!pausedRef.current && !prefersReduced) {
              posRef.current[idx] = wrapOffset(
                posRef.current[idx] + baseSpeeds[idx] * dt,
                half
              );
              changed = true;
            }
          }

          if (changed) applyTransform(idx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [compact, applyTransform]);

  const handleTogglePause = () => {
    targetOffsetRef.current = [null, null];
    setPaused((prev) => !prev);
  };

  const scrollRows = (direction: -1 | 1) => {
    const step = compact ? 220 : 380;
    setPaused(true);
    velocityRef.current = [0, 0];
    targetOffsetRef.current[0] = posRef.current[0] + direction * step;
    targetOffsetRef.current[1] = posRef.current[1] - direction * step;
  };

  // Independent per-row pointer swipe:
  // Wait for clear horizontal intent before engaging drag so vertical page scrolling
  // NEVER pauses or freezes either gallery row.
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    rowIndex: 0 | 1
  ) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const now = performance.now();
    dragRef.current = {
      pending: true,
      active: false,
      rowIndex,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: posRef.current[rowIndex],
      lastX: e.clientX,
      lastTime: now,
      moved: false,
      target: e.currentTarget,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if ((!d.pending && !d.active) || d.pointerId !== e.pointerId || d.rowIndex === -1) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (d.pending && !d.active) {
      if (Math.abs(dy) > 6 && Math.abs(dy) >= Math.abs(dx)) {
        // User is scrolling the page vertically — cancel drag silently and keep gliding
        d.pending = false;
        d.rowIndex = -1;
        d.pointerId = null;
        d.target = null;
        return;
      }
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        d.pending = false;
        d.active = true;
        d.moved = true;
        d.startPos = posRef.current[d.rowIndex as 0 | 1];
        d.startX = e.clientX;
        d.lastX = e.clientX;
        d.lastTime = performance.now();
        targetOffsetRef.current[d.rowIndex as 0 | 1] = null;
        velocityRef.current[d.rowIndex as 0 | 1] = 0;
        try {
          d.target?.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors
        }
      }
      return;
    }

    if (d.active) {
      const idx = d.rowIndex as 0 | 1;
      const half = halfWidthRef.current[idx];
      const now = performance.now();
      const dt = Math.max(1, now - d.lastTime);
      const instantV = -((e.clientX - d.lastX) / dt) * 1000; // px/sec
      velocityRef.current[idx] = velocityRef.current[idx] * 0.4 + instantV * 0.6;
      d.lastX = e.clientX;
      d.lastTime = now;

      posRef.current[idx] = wrapOffset(d.startPos - dx, half);
      applyTransform(idx);
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if ((!d.pending && !d.active) || d.pointerId !== e.pointerId) return;
    if (d.active) {
      try {
        if (d.target && d.target.hasPointerCapture(e.pointerId)) {
          d.target.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }
    const wasActive = d.active;
    const wasMoved = d.moved;
    const idx = d.rowIndex;
    d.pending = false;
    d.active = false;
    d.rowIndex = -1;
    d.pointerId = null;
    d.target = null;

    if (wasActive && (idx === 0 || idx === 1)) {
      velocityRef.current[idx] = Math.max(
        -900,
        Math.min(900, velocityRef.current[idx])
      );
    }

    if (wasMoved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    }
  };

  const handleCardClick = (originalIdx: number, mediaId: string) => {
    if (dragRef.current.moved) return;
    onSelectKey?.(`gallery-${mediaId}`);
    onOpenImage(originalIdx);
  };

  const renderCard = (
    item: {
      media: (typeof GALLERY_MEDIA)[number];
      meta: SiteContent['galleryItems'][number];
      originalIdx: number;
    },
    keyPrefix: string,
    dupIdx: number
  ) => {
    const { media, meta, originalIdx } = item;
    const isActive = activeKey === `gallery-${media.id}`;
    return (
      <button
        key={`${keyPrefix}-${media.id}-${dupIdx}`}
        type="button"
        onClick={() => handleCardClick(originalIdx, media.id)}
        className={`gallery-card group relative shrink-0 aspect-[4/3] overflow-hidden border bg-white/5 text-start cursor-pointer touch-pan-y transition-transform duration-200 ease-out ${
          isActive ? 'neon-active-dark z-20' : 'border-white/15'
        } ${
          compact
            ? 'w-[clamp(185px,48vw,270px)] rounded-xl'
            : 'w-[clamp(320px,26.5vw,400px)] rounded-2xl shadow-[0_10px_24px_rgba(0,0,0,0.24)] hover:scale-[1.03] hover:-translate-y-1 hover:border-[#9CC9FF]/80 hover:z-30'
        }`}
      >
        <Image
          src={media.src}
          alt={meta?.title || 'Clinic gallery'}
          fill
          loading="lazy"
          decoding="async"
          draggable={false}
          quality={72}
          sizes={compact ? '270px' : '400px'}
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#061425]/84 via-[#061425]/15 to-transparent pointer-events-none" />

        {!compact && (
          <span className="absolute top-3.5 end-3.5 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#0A1E36] opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none">
            <Expand className="w-4.5 h-4.5" strokeWidth={2.2} />
          </span>
        )}

        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className={`absolute inset-x-2.5 text-start pointer-events-none ${
            compact ? 'bottom-2.5' : 'bottom-4 inset-x-4'
          }`}
        >
          <p
            className={`font-serif font-semibold text-white leading-snug truncate ${
              compact
                ? 'text-[13px] sm:text-[14.5px]'
                : 'text-[clamp(18px,1.4vw,21px)]'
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
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative w-full overflow-hidden bg-white text-[#0E253F] ${
        compact
          ? 'py-11 scroll-mt-[66px]'
          : 'py-[clamp(52px,5vw,82px)] scroll-mt-[84px]'
      }`}
    >
      {/* Centered Header on Crisp White Surface */}
      <div
        className={`flex flex-col items-center text-center px-4 ${
          compact ? 'mb-6' : 'mb-9'
        }`}
      >
        <LinedKicker align="center">{content.galleryKicker}</LinedKicker>
        <h2
          className={`mt-2.5 font-serif font-medium text-[#0E253F] leading-[1.14] ${
            compact
              ? 'text-[clamp(26px,7.5vw,32px)] font-semibold'
              : 'text-[clamp(34px,3.4vw,52px)]'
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

      {/* Two GPU-Accelerated Midnight-Navy Ribbon Strips */}
      <div dir="ltr">
        {/* STRIP 1 */}
        <div
          className={`relative w-full overflow-hidden bg-[#0A1E36] ${
            compact ? 'py-3' : 'py-6'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(420px circle at 18% 50%, rgba(58, 141, 255, 0.2), transparent 70%)',
          }}
        >
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
              compact ? 'w-8' : 'w-[7%]'
            }`}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
              compact ? 'w-8' : 'w-[7%]'
            }`}
            aria-hidden="true"
          />

          <div
            onPointerDown={(e) => handlePointerDown(e, 0)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{ touchAction: 'pan-y' }}
            className="w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
          >
            <div
              ref={track1Ref}
              style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}
              className={`flex w-max py-2 ${
                compact ? 'gap-2.5 pe-2.5' : 'gap-6 pe-6'
              }`}
            >
              {cardsRowOne.map((item, dupIdx) => renderCard(item, 'r1', dupIdx))}
            </div>
          </div>
        </div>

        {/* Crisp Pure White Divider Band */}
        <div
          className={`w-full bg-white ${compact ? 'h-4' : 'h-6'}`}
          aria-hidden="true"
        />

        {/* STRIP 2 */}
        <div
          className={`relative w-full overflow-hidden bg-[#0A1E36] ${
            compact ? 'py-3' : 'py-6'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(460px circle at 84% 50%, rgba(126, 200, 255, 0.18), transparent 72%)',
          }}
        >
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
              compact ? 'w-8' : 'w-[7%]'
            }`}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-[#0A1E36] via-[#0A1E36]/75 to-transparent z-20 ${
              compact ? 'w-8' : 'w-[7%]'
            }`}
            aria-hidden="true"
          />

          <div
            onPointerDown={(e) => handlePointerDown(e, 1)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{ touchAction: 'pan-y' }}
            className="w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
          >
            <div
              ref={track2Ref}
              style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}
              className={`flex w-max py-2 ${
                compact ? 'gap-2.5 pe-2.5' : 'gap-6 pe-6'
              }`}
            >
              {cardsRowTwo.map((item, dupIdx) => renderCard(item, 'r2', dupIdx))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Centered Arrows + Play/Pause Control */}
      <div className={`flex flex-col items-center ${compact ? 'mt-6' : 'mt-8'}`}>
        <div className="flex items-center justify-center gap-3.5" dir="ltr">
          <button
            type="button"
            onClick={() => scrollRows(-1)}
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
            onClick={() => scrollRows(1)}
            aria-label={isAr ? 'التمرير لليمين' : 'Scroll gallery right'}
            className={`flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0E253F] hover:bg-[#EEF3F9] hover:border-[#0E253F]/40 active:scale-95 transition-all cursor-pointer ${
              compact ? 'w-10 h-10' : 'w-12 h-12'
            }`}
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.1} />
          </button>
        </div>

        <p className="mt-3 text-center text-[14px] sm:text-[15px] font-medium text-[#3A4D63] px-4">
          {isAr
            ? 'اسحب باليد أو استخدم الأسهم للتنقل بين الصور'
            : 'Swipe, drag, or use the arrows to browse all photos'}
        </p>
      </div>
    </section>
  );
}
