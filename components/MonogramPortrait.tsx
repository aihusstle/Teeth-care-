'use client';

interface MonogramPortraitProps {
  name: string;
  role?: string;
  variant?: 'card' | 'modal' | 'avatar';
  className?: string;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(Dr\.|د\.)\s*/i, '')
    .replace(/[.,]/g, ' ')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function MonogramPortrait({
  name,
  role,
  variant = 'card',
  className = '',
}: MonogramPortraitProps) {
  const initials = getInitials(name);

  if (variant === 'avatar') {
    return (
      <div
        className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#EAF2FA] via-[#F7FAFD] to-[#D4E2F1] border-2 border-[#0E253F]/15 shadow-[inset_0_2px_10px_rgba(255,255,255,0.85)] select-none ${className}`}
        aria-hidden="true"
      >
        <span className="font-serif text-[clamp(28px,2.4vw,42px)] font-semibold text-[#0E253F] tracking-wide leading-none">
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F8FC] via-[#E9F1FA] to-[#D8E5F3] select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/65 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#0E253F]/[0.06] blur-2xl"
        aria-hidden="true"
      />

      <div
        className={`relative z-10 flex items-center justify-center rounded-full bg-white/85 border border-[#0E253F]/12 shadow-[0_10px_28px_rgba(14,37,63,0.08)] ${
          variant === 'modal'
            ? 'w-24 h-24 sm:w-28 sm:h-28'
            : 'w-[clamp(68px,6.4vw,98px)] h-[clamp(68px,6.4vw,98px)]'
        }`}
      >
        <span
          className={`font-serif font-semibold text-[#0E253F] tracking-wide leading-none ${
            variant === 'modal' ? 'text-[38px]' : 'text-[clamp(26px,2.4vw,38px)]'
          }`}
        >
          {initials}
        </span>
      </div>

      {role && variant === 'card' && (
        <span className="relative z-10 mt-3 px-3 py-0.5 text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#0E253F]/65 whitespace-nowrap max-w-[90%] truncate">
          {role}
        </span>
      )}
    </div>
  );
}
