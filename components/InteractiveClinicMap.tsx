'use client';

import { useState } from 'react';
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
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative w-full rounded-2xl border border-[#CBD5E1] bg-[#EEF3F9] overflow-hidden ${
        compact ? 'h-[210px]' : 'h-[268px]'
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

      {/* Crisp Floating Clinic Badge */}
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('map')}
        className="absolute bottom-2.5 start-2.5 z-20 inline-flex items-center gap-2 max-w-[calc(100%-20px)] px-3 py-1.5 rounded-full bg-white/95 border border-[#CBD5E1] shadow-md text-[#0E253F] text-[12.5px] font-semibold hover:bg-[#EEF3F9] transition-colors"
      >
        <MapPin className="w-3.5 h-3.5 text-[#0E253F] shrink-0" strokeWidth={2.2} />
        <span className="truncate">{address}</span>
        <ExternalLink className="w-3 h-3 text-[#3A4D63] shrink-0" />
      </a>
    </div>
  );
}
