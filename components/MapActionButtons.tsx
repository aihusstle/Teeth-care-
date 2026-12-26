'use client';

import { MapPin } from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  WHATSAPP_NUMBER,
  type SiteContent,
} from '@/lib/translations';
import { WhatsAppIcon } from './WhatsAppIcon';
import { trackContactEvent } from '@/lib/tracking';

interface MapActionButtonsProps {
  content: SiteContent;
  compact?: boolean;
}

export function MapActionButtons({
  content,
  compact = false,
}: MapActionButtonsProps) {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(content.whatsappMessage)}`;

  return (
    <div
      className={`grid ${
        compact
          ? 'grid-cols-1 min-[390px]:grid-cols-2 gap-2.5 min-[390px]:gap-3 mt-4'
          : 'grid-cols-2 gap-4 mt-5'
      }`}
    >
      {/* Google Maps Button */}
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('map')}
        className={`inline-flex items-center justify-center rounded-full border-[1.5px] border-[#0E253F] bg-white text-[#0E253F] font-bold hover:bg-[#EEF3F9] transition-colors whitespace-nowrap min-w-0 ${
          compact
            ? 'gap-2 py-2.5 px-3 text-[14.5px] min-[410px]:text-[15.5px]'
            : 'gap-2.5 py-3.5 px-6 text-[clamp(15px,1.2vw,17.5px)]'
        }`}
      >
        <MapPin className={compact ? 'w-4.5 h-4.5 shrink-0' : 'w-5 h-5 shrink-0'} strokeWidth={2.2} />
        <span className="truncate">{content.openMapBtn}</span>
      </a>

      {/* Glassy WhatsApp Capsule "Book Now" Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('whatsapp')}
        className={`inline-flex items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-[#25D366]/65 text-[#0B4D26] font-bold shadow-[0_6px_18px_rgba(37,211,102,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:bg-[#25D366]/15 hover:border-[#25D366] transition-all whitespace-nowrap min-w-0 ${
          compact
            ? 'gap-2 py-2 px-3 text-[14.5px] min-[410px]:text-[15.5px]'
            : 'gap-2.5 py-3 px-6 text-[clamp(15px,1.2vw,17.5px)]'
        }`}
      >
        <span
          className={`flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm shrink-0 ${
            compact ? 'w-6.5 h-6.5' : 'w-7.5 h-7.5'
          }`}
        >
          <WhatsAppIcon className={compact ? 'w-4 h-4' : 'w-4.5 h-4.5'} />
        </span>
        <span className="truncate">{content.bookNowWhatsapp}</span>
      </a>
    </div>
  );
}
