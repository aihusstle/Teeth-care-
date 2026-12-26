'use client';

import { WhatsAppIcon } from './WhatsAppIcon';
import { WHATSAPP_NUMBER, type Lang } from '@/lib/translations';
import { trackContactEvent } from '@/lib/tracking';

interface FloatingWhatsAppProps {
  lang: Lang;
  label: string;
  message: string;
}

export function FloatingWhatsApp({
  lang,
  label,
  message,
}: FloatingWhatsAppProps) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const sideClass = lang === 'ar' ? 'left-5 sm:left-6' : 'right-5 sm:right-6';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackContactEvent('whatsapp')}
      aria-label={label}
      title={label}
      style={{ transform: 'translateZ(0)' }}
      className={`fixed bottom-5 sm:bottom-6 ${sideClass} z-[60] flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#25D366] border-2 border-white/85 text-white shadow-[0_10px_28px_rgba(37,211,102,0.5),inset_0_2px_2px_rgba(255,255,255,0.45)] hover:bg-[#1EBE5B] hover:scale-105 active:scale-95 transition-all will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E253F]`}
    >
      <WhatsAppIcon className="w-8 h-8 drop-shadow-[0_1px_2px_rgba(0,0,0,0.16)]" />
    </a>
  );
}
