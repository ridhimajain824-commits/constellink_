interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_10px_rgba(155,124,255,0.35)]"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill="#131A2E"
          stroke="rgba(155,124,255,0.45)"
          strokeWidth="1.2"
        />
        <path
          d="M8.5 22L13.5 12.5L23.5 9.5L19 20L8.5 22Z"
          stroke="#42E8F5"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="8.5" cy="22" r="1.9" fill="#F4F5FF" />
        <circle cx="13.5" cy="12.5" r="2.2" fill="#9B7CFF" />
        <circle cx="23.5" cy="9.5" r="1.8" fill="#42E8F5" />
        <circle cx="19" cy="20" r="1.6" fill="#FF6EC7" />
      </svg>
      {!compact && (
        <span className="font-heading text-[1.125rem] font-semibold tracking-[-0.02em] text-[#F4F5FF]">
          Constellink
        </span>
      )}
    </span>
  );
}
