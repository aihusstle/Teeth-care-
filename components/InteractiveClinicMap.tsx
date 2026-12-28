'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL } from '@/lib/translations';
import { trackContactEvent } from '@/lib/tracking';

interface InteractiveClinicMapProps {
  label: string;
  address: string;
  compact?: boolean;
}

const CLINIC_MAP_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=55.2588%2C25.1972%2C55.2828%2C25.2124&layer=mapnik&marker=25.2048%2C55.2708';

export function InteractiveClinicMap({
  label,
  address,
  compact = false,
}: InteractiveClinicMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Defer heavy map iframe mounting until the user scrolls near the Location section
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(id);
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin: '280px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl border border-[#CBD5E1] bg-[#EEF3F9] overflow-hidden ${
        compact ? 'h-[210px]' : 'h-[340px] lg:h-[380px]'
      }`}
    >
      {/* Subtle loading fallback surface shown until interactive map tiles finish */}
      {!loaded && (
        <div
          className="absolute inset-0 wireframe-map flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-[#0E253F]/20 shadow-sm text-[#0E253F]">
            <MapPin className="w-6 h-6 fill-[#0E253F] text-white" strokeWidth={1.5} />
          </span>
        </div>
      )}

      {shouldLoad && (
        <iframe
          title={label}
          src={CLINIC_MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          className={`relative z-10 w-full h-full border-0 transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Crisp Floating Clinic Badge */}
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('map')}
        className={`absolute bottom-3 start-3 z-20 inline-flex items-center gap-2 max-w-[calc(100%-24px)] rounded-full bg-white/96 border border-[#CBD5E1] shadow-md text-[#0E253F] font-semibold hover:bg-[#EEF3F9] transition-colors ${
          compact ? 'px-3 py-1.5 text-[12.5px]' : 'px-4 py-2 text-[14px]'
        }`}
      >
        <MapPin className="w-4 h-4 text-[#0E253F] shrink-0" strokeWidth={2.2} />
        <span className="truncate">{address}</span>
        <ExternalLink className="w-3.5 h-3.5 text-[#1E2E42] shrink-0" />
      </a>
    </div>
  );
}
