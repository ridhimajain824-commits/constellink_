import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { createSeededRng } from '@/utils/prng';

interface HeroStar {
  id: string;
  x: number;
  y: number;
  r: number;
  brightness: number;
  role: 'violet' | 'cyan' | 'gold' | 'white';
  label?: string;
}

interface HeroEdge {
  id: string;
  from: string;
  to: string;
  tone: 'cyan' | 'violet';
  pulse?: boolean;
}

const HERO_STARS: HeroStar[] = [
  { id: 'h1', x: 185, y: 245, r: 4.0, brightness: 0.9, role: 'cyan', label: 'ALTAIR-01' },
  { id: 'h2', x: 315, y: 155, r: 5.4, brightness: 1.0, role: 'violet', label: 'VEGA PRIME' },
  { id: 'h3', x: 470, y: 125, r: 3.4, brightness: 0.8, role: 'white' },
  { id: 'h4', x: 635, y: 185, r: 5.8, brightness: 1.0, role: 'violet', label: 'SYZYGY' },
  { id: 'h5', x: 785, y: 285, r: 3.9, brightness: 0.9, role: 'cyan' },
  { id: 'h6', x: 725, y: 465, r: 4.8, brightness: 0.95, role: 'cyan', label: 'LYRA NODE' },
  { id: 'h7', x: 565, y: 545, r: 3.5, brightness: 0.82, role: 'white' },
  { id: 'h8', x: 405, y: 615, r: 5.2, brightness: 0.98, role: 'violet', label: 'MERIDIAN' },
  { id: 'h9', x: 245, y: 515, r: 3.8, brightness: 0.86, role: 'cyan' },
  { id: 'h10', x: 140, y: 385, r: 3.2, brightness: 0.72, role: 'white' },
  { id: 'h11', x: 410, y: 335, r: 6.2, brightness: 1.0, role: 'gold', label: 'NEXUS CORE' },
  { id: 'h12', x: 560, y: 355, r: 4.4, brightness: 0.92, role: 'cyan' },
  { id: 'h13', x: 335, y: 455, r: 3.4, brightness: 0.78, role: 'white' },
  { id: 'h14', x: 650, y: 655, r: 4.0, brightness: 0.88, role: 'violet', label: 'APHELION' },
];

const HERO_EDGES: HeroEdge[] = [
  { id: 'e1', from: 'h1', to: 'h2', tone: 'cyan' },
  { id: 'e2', from: 'h2', to: 'h3', tone: 'violet' },
  { id: 'e3', from: 'h3', to: 'h4', tone: 'cyan', pulse: true },
  { id: 'e4', from: 'h4', to: 'h5', tone: 'violet' },
  { id: 'e5', from: 'h5', to: 'h6', tone: 'cyan' },
  { id: 'e6', from: 'h6', to: 'h7', tone: 'cyan', pulse: true },
  { id: 'e7', from: 'h7', to: 'h8', tone: 'violet' },
  { id: 'e8', from: 'h8', to: 'h9', tone: 'cyan' },
  { id: 'e9', from: 'h9', to: 'h10', tone: 'violet' },
  { id: 'e10', from: 'h10', to: 'h1', tone: 'cyan' },
  { id: 'e11', from: 'h2', to: 'h11', tone: 'cyan', pulse: true },
  { id: 'e12', from: 'h11', to: 'h12', tone: 'cyan' },
  { id: 'e13', from: 'h12', to: 'h4', tone: 'violet' },
  { id: 'e14', from: 'h12', to: 'h6', tone: 'cyan' },
  { id: 'e15', from: 'h11', to: 'h13', tone: 'violet' },
  { id: 'e16', from: 'h13', to: 'h8', tone: 'cyan' },
  { id: 'e17', from: 'h7', to: 'h14', tone: 'violet' },
];

interface HeroConstellationProps {
  reducedMotion?: boolean;
}

export function HeroConstellation({ reducedMotion = false }: HeroConstellationProps) {
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 460, y: 380 });
  const [hoveredStarId, setHoveredStarId] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const starLookup = useMemo(() => new Map(HERO_STARS.map((s) => [s.id, s])), []);

  const microStars = useMemo(() => {
    const rng = createSeededRng(90421);
    return Array.from({ length: 40 }, (_, idx) => ({
      id: `ms-${idx}`,
      x: 40 + rng() * 840,
      y: 40 + rng() * 680,
      r: 0.8 + rng() * 1.2,
      alpha: 0.2 + rng() * 0.45,
      color: idx % 4 === 0 ? '#42E8F5' : idx % 3 === 0 ? '#9B7CFF' : '#F4F5FF',
    }));
  }, []);

  const offsetX = reducedMotion ? 0 : ((pointer.x - 460) / 460) * 10;
  const offsetY = reducedMotion ? 0 : ((pointer.y - 380) / 380) * 10;

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 920;
    const y = ((e.clientY - rect.top) / rect.height) * 760;
    setPointer({ x, y });
  };

  return (
    <div
      className={`relative w-full ${
        reducedMotion ? '' : 'animate-cosmic-float'
      }`}
    >
      <svg
        viewBox="0 0 920 760"
        role="img"
        aria-label="Interactive cosmic constellation illustration"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          setPointer({ x: 460, y: 380 });
          setHoveredStarId(null);
        }}
        className="h-auto w-full select-none overflow-visible"
      >
        <defs>
          <radialGradient id="hero-atmosphere" cx="52%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#9B7CFF" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#42E8F5" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#080B18" stopOpacity="0" />
          </radialGradient>
          <filter id="hero-star-glow" x="-110%" y="-110%" width="320%" height="320%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Atmospheric nebula backdrop glow */}
        <circle cx="470" cy="375" r="365" fill="url(#hero-atmosphere)" />

        {/* Orbital rings & degree markings */}
        <g fill="none">
          <circle
            cx="465"
            cy="380"
            r="315"
            stroke="rgba(155, 124, 255, 0.28)"
            strokeWidth="1.1"
            strokeDasharray="3 7"
          />
          <circle
            cx="465"
            cy="380"
            r="225"
            stroke="rgba(66, 232, 245, 0.2)"
            strokeWidth="0.9"
          />
          <ellipse
            cx="465"
            cy="380"
            rx="345"
            ry="152"
            transform="rotate(-22 465 380)"
            stroke="rgba(255, 110, 199, 0.22)"
            strokeWidth="0.9"
          />
          <line x1="120" y1="380" x2="165" y2="380" stroke="#42E8F5" strokeOpacity="0.45" />
          <line x1="765" y1="380" x2="810" y2="380" stroke="#42E8F5" strokeOpacity="0.45" />
          <line x1="465" y1="36" x2="465" y2="75" stroke="#9B7CFF" strokeOpacity="0.5" />
          <line x1="465" y1="685" x2="465" y2="724" stroke="#9B7CFF" strokeOpacity="0.5" />
        </g>

        {/* Coordinate labels */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#A3AEC9">
          <text x="58" y="48">
            RA 18h 36m 56s
          </text>
          <text x="58" y="66" fill="#9B7CFF">
            EPOCH J2000.0
          </text>
          <text x="862" y="48" textAnchor="end">
            DEC +38° 47′ 01″
          </text>
          <text x="862" y="718" textAnchor="end" fill="#42E8F5">
            14 NODES · 17 LINKS
          </text>
        </g>

        {/* Sparse local starfield */}
        <g>
          {microStars.map((m) => (
            <circle
              key={m.id}
              cx={m.x + offsetX * 0.35}
              cy={m.y + offsetY * 0.35}
              r={m.r}
              fill={m.color}
              fillOpacity={m.alpha}
            />
          ))}
        </g>

        {/* Main interactive constellation group */}
        <g
          style={{
            transform: `translate(${offsetX}px, ${offsetY}px)`,
            transition: 'transform 220ms ease-out',
          }}
        >
          {HERO_EDGES.map((edge, idx) => {
            const from = starLookup.get(edge.from);
            const to = starLookup.get(edge.to);
            if (!from || !to) return null;

            const isConnectedToHover =
              hoveredStarId === edge.from || hoveredStarId === edge.to;

            const baseStroke = edge.tone === 'cyan' ? '#42E8F5' : '#9B7CFF';

            return (
              <g key={edge.id}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isConnectedToHover ? '#FFD166' : baseStroke}
                  strokeWidth={isConnectedToHover ? 5.5 : 3.5}
                  strokeOpacity={isConnectedToHover ? 0.25 : 0.12}
                  strokeLinecap="round"
                />
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isConnectedToHover ? '#FFD166' : baseStroke}
                  strokeWidth={isConnectedToHover ? 2.2 : 1.4}
                  strokeOpacity={isConnectedToHover ? 0.95 : 0.62}
                  strokeLinecap="round"
                />
                {edge.pulse && !reducedMotion && isVisible && (
                  <motion.circle
                    r="3.2"
                    fill="#F4F5FF"
                    initial={{ cx: from.x, cy: from.y, opacity: 0 }}
                    animate={{
                      cx: [from.x, to.x],
                      cy: [from.y, to.y],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3.0 + idx * 0.2,
                      repeat: Infinity,
                      repeatDelay: 2.0 + idx * 0.3,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}

          {HERO_STARS.map((star) => {
            const dx = pointer.x - star.x;
            const dy = pointer.y - star.y;
            const dist = Math.hypot(dx, dy);
            const proximityBoost = Math.max(0, 1 - dist / 155);
            const isHovered = hoveredStarId === star.id;

            const haloColor =
              star.role === 'gold'
                ? '#FFD166'
                : star.role === 'violet'
                  ? '#9B7CFF'
                  : star.role === 'cyan'
                    ? '#42E8F5'
                    : '#F4F5FF';

            return (
              <g
                key={star.id}
                onPointerEnter={() => setHoveredStarId(star.id)}
                onPointerLeave={() => setHoveredStarId(null)}
                className="cursor-pointer"
              >
                <circle cx={star.x} cy={star.y} r="24" fill="transparent" />
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={star.r * (2.8 + proximityBoost * 1.5)}
                  fill={haloColor}
                  fillOpacity={0.14 + proximityBoost * 0.24}
                />
                {star.r >= 4.4 && (
                  <g stroke={haloColor} strokeOpacity="0.58" strokeWidth="1">
                    <line
                      x1={star.x - star.r * 2.3}
                      y1={star.y}
                      x2={star.x + star.r * 2.3}
                      y2={star.y}
                    />
                    <line
                      x1={star.x}
                      y1={star.y - star.r * 2.3}
                      x2={star.x}
                      y2={star.y + star.r * 2.3}
                    />
                  </g>
                )}
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={star.r + (isHovered ? 1.6 : proximityBoost * 0.9)}
                  fill="#F4F5FF"
                  fillOpacity={star.brightness}
                  filter="url(#hero-star-glow)"
                />
                {star.label && (
                  <g transform={`translate(${star.x + 12}, ${star.y - 10})`}>
                    {isHovered && (
                      <rect
                        x="-5"
                        y="-11"
                        width={star.label.length * 7 + 12}
                        height="18"
                        rx="5"
                        fill="#131A2E"
                        fillOpacity="0.95"
                        stroke="#42E8F5"
                        strokeWidth="1"
                      />
                    )}
                    <text
                      x="1"
                      y="1"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10.5"
                      fill={isHovered ? '#F4F5FF' : '#A3AEC9'}
                    >
                      {star.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
