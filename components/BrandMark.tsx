import { Smile } from 'lucide-react';

interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
  name?: string;
  subtitle?: string;
}

export function BrandMark({
  inverted = false,
  compact = false,
  name = 'SmileAura',
  subtitle = 'Dental Clinic',
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 shrink-0 select-none">
      <span
        className={`flex items-center justify-center rounded-xl border-2 shrink-0 ${
          compact ? 'w-11 h-11' : 'w-12 h-12'
        } ${
          inverted
            ? 'border-white/85 text-white'
            : 'border-[#0E253F] text-[#0E253F]'
        }`}
        aria-hidden="true"
      >
        <Smile className={compact ? 'w-6 h-6' : 'w-7 h-7'} strokeWidth={1.6} />
      </span>
      <span className="flex flex-col leading-[1.08]">
        <span
          className={`font-serif font-semibold tracking-tight whitespace-nowrap ${
            compact
              ? 'text-[clamp(19px,1.55vw,24px)]'
              : 'text-[clamp(21px,1.75vw,27px)]'
          } ${inverted ? 'text-white' : 'text-[#0E253F]'}`}
        >
          {name}
        </span>
        <span
          className={`font-sans font-medium tracking-wide whitespace-nowrap ${
            compact
              ? 'text-[clamp(13.5px,1.05vw,16px)]'
              : 'text-[clamp(14.5px,1.15vw,17px)]'
          } ${inverted ? 'text-white/90' : 'text-[#1E2E42]'}`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );
}
