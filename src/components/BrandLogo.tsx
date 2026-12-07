import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#141416] border border-[#c99738]/40 ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 ${
            compact ? 'w-8 h-8' : 'w-9 h-9'
          } ${
            isLightText
              ? 'bg-white text-[var(--brand-dark)]'
              : 'bg-[var(--brand-dark)] text-white'
          }`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-5 h-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 9.5H25M16 9.5V23.5"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="22.5" cy="20.5" r="2.5" fill="var(--brand-primary)" />
          </svg>
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-[#d4a84f]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
