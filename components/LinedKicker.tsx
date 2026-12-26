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
      className={`flex items-center gap-2.5 sm:gap-3.5 max-w-full ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <span
        className="h-[1.5px] w-5 sm:w-9 bg-[#0E253F]/30 shrink-0 rounded-full"
        aria-hidden="true"
      />
      <span
        className={`text-[13px] min-[380px]:text-[14px] sm:text-[clamp(15.5px,1.22vw,18.5px)] font-bold tracking-[0.12em] rtl:tracking-normal text-[#0E253F] uppercase rtl:normal-case leading-snug ${
          align === 'center' ? 'text-center' : 'text-start'
        }`}
      >
        {children}
      </span>
      <span
        className="h-[1.5px] w-5 sm:w-9 bg-[#0E253F]/30 shrink-0 rounded-full"
        aria-hidden="true"
      />
    </div>
  );
}
