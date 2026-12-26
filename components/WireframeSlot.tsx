import type { LucideIcon } from 'lucide-react';
import { ImageOff } from 'lucide-react';

interface WireframeSlotProps {
  label: string;
  sublabel?: string;
  dimension?: string;
  icon?: LucideIcon;
  variant?: 'default' | 'dense' | 'avatar' | 'portrait';
  className?: string;
}

export function WireframeSlot({
  label,
  sublabel,
  dimension,
  icon: Icon = ImageOff,
  variant = 'default',
  className = '',
}: WireframeSlotProps) {
  const bgClass =
    variant === 'dense' ? 'wireframe-surface-dense' : 'wireframe-surface';

  if (variant === 'avatar') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center rounded-full border-2 border-dashed border-[#0E253F]/25 ${bgClass} ${className}`}
        role="img"
        aria-label={label}
      >
        <Icon className="w-[38%] h-[38%] text-[#0E253F]/50" strokeWidth={1.4} />
        <span className="mt-1 text-[clamp(13px,1.05vw,16px)] font-semibold text-[#1E2E42] whitespace-nowrap">
          {label}
        </span>
      </div>
    );
  }

  if (variant === 'portrait') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-white/65 wireframe-surface ${className}`}
        role="img"
        aria-label={label}
      >
        <span
          className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#0E253F]/25"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#0E253F]/25"
          aria-hidden="true"
        />
        <div className="flex flex-col items-center text-center px-4">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/90 border border-[#0E253F]/15 text-[#0E253F]/60 mb-3">
            <Icon className="w-7 h-7" strokeWidth={1.45} />
          </div>
          <p className="text-[clamp(15px,1.2vw,18px)] font-semibold text-[#0E253F] leading-tight">
            {label}
          </p>
          {sublabel && (
            <p className="mt-1 text-[clamp(13px,1.02vw,16px)] text-[#3A4D63]">
              {sublabel}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden ${bgClass} ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Subtle architectural corner registration marks */}
      <span
        className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#0E253F]/22"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#0E253F]/22"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#0E253F]/22"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#0E253F]/22"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 py-4">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/85 border border-[#0E253F]/15 text-[#0E253F]/65 mb-4">
          <Icon className="w-8 h-8" strokeWidth={1.5} />
        </div>
        <p className="text-[clamp(17px,1.4vw,22px)] font-semibold text-[#0E253F] tracking-tight text-balance">
          {label}
        </p>
        {sublabel && (
          <p className="mt-1.5 text-[clamp(14px,1.15vw,18px)] font-normal text-[#1E2E42] max-w-sm leading-snug">
            {sublabel}
          </p>
        )}
        {dimension && (
          <span className="mt-2.5 text-[clamp(13px,1.05vw,16px)] font-medium text-[#3A4D63] tabular-nums tracking-wide">
            {dimension}
          </span>
        )}
      </div>
    </div>
  );
}
