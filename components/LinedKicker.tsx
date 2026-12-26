'use client';

interface LinedKickerProps {
  children: string;
  align?: 'center' | 'start';
  className?: string;
}

export function LinedKicker({
  children,
  align = 'center',
  className = '',
}: LinedKickerProps) {
  return (
    <div
      className={`flex items-center gap-3.5 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <span
        className="h-[1.5px] w-7 sm:w-9 bg-[#0E253F]/30 shrink-0 rounded-full"
        aria-hidden="true"
      />
      <span className="text-[14px] sm:text-[clamp(15px,1.25vw,18.5px)] font-bold tracking-[0.12em] text-[#0E253F] uppercase whitespace-nowrap">
        {children}
      </span>
      <span
        className="h-[1.5px] w-7 sm:w-9 bg-[#0E253F]/30 shrink-0 rounded-full"
        aria-hidden="true"
      />
    </div>
  );
}
