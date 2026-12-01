import type { AvatarId } from '@/types/game';

interface AstronomicalAvatarProps {
  avatar: AvatarId;
  color?: string;
  size?: number;
  className?: string;
}

export function AstronomicalAvatar({
  avatar,
  color = '#42E8F5',
  size = 40,
  className = '',
}: AstronomicalAvatarProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-[rgba(155,124,255,0.28)] bg-[#131A2E]/90 shadow-[inset_0_1px_0_rgba(244,245,255,0.06)] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 24 24"
        fill="none"
      >
        {avatar === 'moon' && (
          <>
            <path
              d="M17.5 14.8A6.8 6.8 0 0 1 9.2 6.5a6.8 6.8 0 1 0 8.3 8.3Z"
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="16.5" cy="6.5" r="1.1" fill={color} />
          </>
        )}
        {avatar === 'saturn' && (
          <>
            <circle cx="12" cy="12" r="4.5" stroke={color} strokeWidth="1.6" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3"
              transform="rotate(-24 12 12)"
              stroke={color}
              strokeWidth="1.4"
              strokeOpacity="0.88"
            />
          </>
        )}
        {avatar === 'eclipse' && (
          <>
            <circle cx="10.5" cy="12" r="5.5" stroke={color} strokeWidth="1.6" />
            <circle
              cx="13.8"
              cy="12"
              r="5.5"
              fill="#131A2E"
              stroke={color}
              strokeWidth="1.4"
              strokeDasharray="2 2"
            />
          </>
        )}
        {avatar === 'comet' && (
          <>
            <circle
              cx="16.5"
              cy="7.5"
              r="2.6"
              stroke={color}
              strokeWidth="1.6"
              fill={color}
              fillOpacity="0.25"
            />
            <path
              d="M14.2 9.8L5.5 18.5M12.5 7.5L4.5 13.5M16.5 11.5L10.5 19.5"
              stroke={color}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        )}
        {avatar === 'nebula' && (
          <>
            <path
              d="M12 4.5C15.8 4.5 19 7.2 19 11C19 15.2 15.5 19.5 11.5 19.5C7.8 19.5 5 16.5 5 12.8C5 9.2 8.2 7 11.8 7C14.2 7 16 8.8 16 11.1C16 13.4 14.1 15 12 15C10.3 15 9.2 13.8 9.2 12.2"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="12" cy="11.5" r="1.4" fill={color} />
          </>
        )}
        {avatar === 'orbit' && (
          <>
            <circle cx="12" cy="12" r="2.1" fill={color} />
            <circle cx="12" cy="12" r="6.8" stroke={color} strokeWidth="1.3" strokeOpacity="0.72" />
            <circle cx="18.2" cy="9.2" r="1.6" fill="#F4F5FF" />
            <circle cx="6.2" cy="15.5" r="1.2" fill={color} />
          </>
        )}
        {avatar === 'star' && (
          <path
            d="M12 3.5L13.9 10.1L20.5 12L13.9 13.9L12 20.5L10.1 13.9L3.5 12L10.1 10.1L12 3.5Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill={color}
            fillOpacity="0.2"
          />
        )}
        {avatar === 'meteor' && (
          <>
            <path
              d="M16.5 6.5L7.5 15.5"
              stroke={color}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M18.5 10.5L12.5 16.5M13.5 5.5L8.5 10.5"
              stroke={color}
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
            <circle
              cx="6.8"
              cy="16.2"
              r="2.2"
              stroke={color}
              strokeWidth="1.5"
              fill={color}
              fillOpacity="0.3"
            />
          </>
        )}
      </svg>
    </div>
  );
}
