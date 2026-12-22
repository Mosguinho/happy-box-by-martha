interface BrandLogoProps {
  compact?: boolean;
  light?: boolean;
}

export function BrandLogo({ compact = false, light = true }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Emblem echoing the real Happy Box by Martha logo: matte black gift box + metallic gold bow + ivory rosette cake */}
      <span
        className={`relative inline-flex shrink-0 items-center justify-center rounded-full border border-[#CFA658]/50 bg-[#F3E2D4] shadow-[0_6px_20px_rgba(207,166,88,0.18)] ${
          compact ? 'h-9 w-9' : 'h-11 w-11'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="h-[82%] w-[82%]">
          {/* Open lid behind box */}
          <path
            d="M15 24L20 13h24l5 11z"
            fill="#1D1916"
            stroke="#CFA658"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Gold satin ribbon bow on lid */}
          <path
            d="M32 18c-6.5-8-14-4.5-10.5 0.5 2 2.8 7 1.8 10.5-0.5zM32 18c6.5-8 14-4.5 10.5 0.5-2 2.8-7 1.8-10.5-0.5z"
            fill="#DFBA71"
            stroke="#9E772E"
            strokeWidth="1"
          />
          {/* Ivory rosette cake tucked inside */}
          <path d="M22 30c0-3.5 4.5-5.5 10-5.5s10 2 10 5.5v4H22z" fill="#FAF6F0" />
          <circle cx="27" cy="27.5" r="2.2" fill="#EFE4D6" />
          <circle cx="32" cy="26.5" r="2.4" fill="#EFE4D6" />
          <circle cx="37" cy="27.5" r="2.2" fill="#EFE4D6" />
          {/* Matte black gift box front */}
          <rect
            x="14"
            y="31"
            width="36"
            height="22"
            rx="2.5"
            fill="#14110F"
            stroke="#CFA658"
            strokeWidth="1.6"
          />
          {/* Gold satin vertical stripe + subtle lid band */}
          <rect x="29.8" y="31" width="4.4" height="22" fill="#CFA658" opacity="0.9" />
          <line x1="14" y1="35" x2="50" y2="35" stroke="#DFBA71" strokeWidth="1" opacity="0.65" />
          <circle cx="32" cy="18.2" r="2.2" fill="#CFA658" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.04em] ${
            compact ? 'text-lg' : 'text-[22px]'
          } ${light ? 'text-[#FAF6F0]' : 'text-[#181411]'}`}
        >
          Happy Box
        </span>
        <span
          className={`font-serif italic tracking-[0.08em] ${
            compact ? 'text-[11px]' : 'text-[12.5px]'
          } ${light ? 'text-[#DFBA71]' : 'text-[#9A742B]'}`}
        >
          by Martha
        </span>
      </span>
    </span>
  );
}
