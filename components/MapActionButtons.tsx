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
      className={`grid grid-cols-2 ${
        compact ? 'gap-3 mt-4' : 'gap-4 mt-4'
      }`}
    >
      {/* Google Maps Button */}
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('map')}
        className={`inline-flex items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#0E253F] bg-white text-[#0E253F] font-bold hover:bg-[#EEF3F9] transition-colors whitespace-nowrap ${
          compact
            ? 'py-3 px-4 text-[15.5px]'
            : 'py-3 px-5 text-[clamp(15px,1.15vw,17px)]'
        }`}
      >
        <MapPin className="w-5 h-5 shrink-0" strokeWidth={2.2} />
        <span>{content.openMapBtn}</span>
      </a>

      {/* Glassy WhatsApp Capsule "Book Now" Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactEvent('whatsapp')}
        className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-white/85 backdrop-blur-md border border-[#25D366]/65 text-[#0B4D26] font-bold shadow-[0_6px_18px_rgba(37,211,102,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:bg-[#25D366]/15 hover:border-[#25D366] transition-all whitespace-nowrap ${
          compact
            ? 'py-2.5 px-4 text-[15.5px]'
            : 'py-2.5 px-5 text-[clamp(15px,1.15vw,17px)]'
        }`}
      >
        <span className="flex items-center justify-center w-7.5 h-7.5 rounded-full bg-[#25D366] text-white shadow-sm shrink-0">
          <WhatsAppIcon className="w-4.5 h-4.5" />
        </span>
        <span>{content.bookNowWhatsapp}</span>
      </a>
    </div>
  );
}
