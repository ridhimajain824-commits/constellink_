import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import type { ConstellationDesign, UnlockedEdgeRecord } from '@/types/game';

interface ConstellationEngineProps {
  constellation: ConstellationDesign;
  unlockedEdges?: UnlockedEdgeRecord[];
  revealAll?: boolean;
  showSilhouette?: boolean;
  showLabels?: boolean;
  showCoordinates?: boolean;
  player1Color?: string;
  player2Color?: string;
  highlightEdgeId?: string | null;
  interactive?: boolean;
  reducedMotion?: boolean;
  compact?: boolean;
  celebrate?: boolean;
  className?: string;
}

export function ConstellationEngine({
  constellation,
  unlockedEdges = [],
  revealAll = false,
  showSilhouette = false,
  showLabels = false,
  showCoordinates = true,
  player1Color = '#42E8F5',
  player2Color = '#FF6EC7',
  highlightEdgeId = null,
  interactive = true,
  reducedMotion = false,
  compact = false,
  celebrate = false,
  className = '',
}: ConstellationEngineProps) {
  const [hoveredStarId, setHoveredStarId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const starMap = useMemo(() => {
    return new Map(constellation.stars.map((s) => [s.id, s]));
  }, [constellation.stars]);

  const unlockedEdgeMap = useMemo(() => {
    const map = new Map<string, UnlockedEdgeRecord>();
    for (const item of unlockedEdges) {
      map.set(item.edgeId, item);
    }
    return map;
  }, [unlockedEdges]);

  const activeStarIds = useMemo(() => {
    if (revealAll) {
      return new Set(constellation.stars.map((s) => s.id));
    }
    const ids = new Set<string>();
    for (const edge of constellation.edges) {
      if (unlockedEdgeMap.has(edge.id)) {
        ids.add(edge.from);
        ids.add(edge.to);
      }
    }
    return ids;
  }, [constellation.edges, constellation.stars, revealAll, unlockedEdgeMap]);

  const isCompleted =
    revealAll ||
    (constellation.edges.length > 0 &&
      unlockedEdges.length >= constellation.edges.length);

  const progressRatio = revealAll
    ? 1
    : constellation.edges.length > 0
      ? unlockedEdges.length / constellation.edges.length
      : 0;

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive || reducedMotion || compact) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 6, y: ny * 6 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHoveredStarId(null);
  };

  const glowId = `constellation-glow-${constellation.id}`;
  const starBlurId = `star-soft-${constellation.id}`;

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 1000 800"
        role="img"
        aria-label={`${revealAll ? constellation.name : 'Mystery'} constellation chart with ${
          revealAll ? constellation.edges.length : unlockedEdges.length
        } of ${constellation.edges.length} connections illuminated`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isCompleted ? '#FFD166' : '#42E8F5'}
              stopOpacity={0.08 + progressRatio * 0.14}
            />
            <stop
              offset="48%"
              stopColor="#9B7CFF"
              stopOpacity={0.05 + progressRatio * 0.08}
            />
            <stop offset="100%" stopColor="#080B18" stopOpacity="0" />
          </radialGradient>
          <filter id={starBlurId} x="-90%" y="-90%" width="280%" height="280%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Atmospheric nebula glow */}
        <circle cx="500" cy="400" r="375" fill={`url(#${glowId})`} />

        {/* Subtle astronomical reticle */}
        {!compact && (
          <g opacity="0.52" stroke="rgba(155, 124, 255, 0.35)" strokeWidth="1" fill="none">
            <circle cx="500" cy="400" r="322" strokeDasharray="3 7" />
            <circle
              cx="500"
              cy="400"
              r="218"
              stroke="rgba(66, 232, 245, 0.25)"
              strokeOpacity="0.55"
            />
            <line x1="145" y1="400" x2="180" y2="400" stroke="#42E8F5" strokeOpacity="0.45" />
            <line x1="820" y1="400" x2="855" y2="400" stroke="#42E8F5" strokeOpacity="0.45" />
            <line x1="500" y1="55" x2="500" y2="90" stroke="#9B7CFF" strokeOpacity="0.5" />
            <line x1="500" y1="710" x2="500" y2="745" stroke="#9B7CFF" strokeOpacity="0.5" />
            {/* Corner ticks */}
            <path d="M 54 74 L 54 54 L 74 54" stroke="#42E8F5" strokeOpacity="0.5" />
            <path d="M 926 54 L 946 54 L 946 74" stroke="#42E8F5" strokeOpacity="0.5" />
            <path d="M 54 726 L 54 746 L 74 746" stroke="#42E8F5" strokeOpacity="0.5" />
            <path d="M 926 746 L 946 746 L 946 726" stroke="#42E8F5" strokeOpacity="0.5" />
          </g>
        )}

        {/* Celebration shockwave ring on completion */}
        {celebrate && !reducedMotion && (
          <motion.circle
            cx="500"
            cy="400"
            fill="none"
            stroke="#FFD166"
            strokeWidth="2"
            initial={{ r: 80, opacity: 0.75 }}
            animate={{ r: 340, opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        )}

        <g
          style={{
            transform: `translate(${tilt.x}px, ${tilt.y}px)`,
            transition: 'transform 220ms ease-out',
          }}
        >
          {/* Hidden picture silhouette (only shown on Reveal / Showcase) */}
          {showSilhouette && (
            <motion.path
              d={constellation.silhouettePath}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reducedMotion ? 0 : 1.1, ease: 'easeOut' }}
              fill={isCompleted ? 'rgba(255, 209, 102, 0.06)' : 'rgba(66, 232, 245, 0.06)'}
              stroke={isCompleted ? 'rgba(255, 209, 102, 0.45)' : 'rgba(155, 124, 255, 0.42)'}
              strokeWidth="1.6"
              strokeDasharray="5 6"
              strokeLinejoin="round"
            />
          )}

          {/* Active connecting lines (Cyan by default or player-colored) */}
          {constellation.edges.map((edge) => {
            const from = starMap.get(edge.from);
            const to = starMap.get(edge.to);
            if (!from || !to) return null;

            const record = unlockedEdgeMap.get(edge.id);
            const isUnlocked = revealAll || Boolean(record);

            if (!isUnlocked) {
              return null;
            }

            const strokeColor = record
              ? record.unlockedBy === 1
                ? player1Color
                : player2Color
              : '#42E8F5';

            const isHighlighted = highlightEdgeId === edge.id;
            const isConnectedHover =
              hoveredStarId === edge.from || hoveredStarId === edge.to;

            return (
              <g key={edge.id}>
                {/* Soft cyan/player under-glow */}
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={strokeColor}
                  strokeWidth={isHighlighted || isConnectedHover ? 7.5 : 4.5}
                  strokeOpacity={isHighlighted || isConnectedHover ? 0.32 : 0.16}
                  strokeLinecap="round"
                />
                {/* Crisp glowing star connection */}
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={strokeColor}
                  strokeWidth={isHighlighted || isConnectedHover ? 2.6 : 2}
                  strokeOpacity={0.96}
                  strokeLinecap="round"
                  initial={
                    reducedMotion
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0.35 }
                  }
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
                />
                {isHighlighted && !reducedMotion && (
                  <motion.circle
                    r="4.8"
                    fill="#F4F5FF"
                    initial={{ cx: from.x, cy: from.y, opacity: 1 }}
                    animate={{ cx: to.x, cy: to.y, opacity: [1, 1, 0] }}
                    transition={{ duration: 0.85, ease: 'easeInOut' }}
                  />
                )}
              </g>
            );
          })}

          {/* Star Nodes */}
          {constellation.stars.map((star, idx) => {
            const isActive = activeStarIds.has(star.id);
            const isHovered = hoveredStarId === star.id;
            const isImportantStar = star.magnitude === 3;
            const baseRadius = isImportantStar ? 5.6 : star.magnitude === 2 ? 4.3 : 3.3;
            const displayRadius = isActive
              ? baseRadius + (isHovered ? 1.8 : 0)
              : compact
                ? 2.4
                : 3.1;

            // Violet for important stars, Gold for completed highlight, Cyan for active regular stars
            const nodeHaloColor = isCompleted && isImportantStar
              ? '#FFD166'
              : isImportantStar
                ? '#9B7CFF'
                : '#42E8F5';
            const nodeCoreColor = isActive
              ? isImportantStar
                ? isCompleted
                  ? '#FFF3CE'
                  : '#E8DDFF'
                : '#E6FCFF'
              : '#3E4B6E';

            const tooltipLabel = star.label ?? `Node ${String(idx + 1).padStart(2, '0')}`;

            return (
              <g
                key={star.id}
                onPointerEnter={() => interactive && setHoveredStarId(star.id)}
                onPointerLeave={() => interactive && setHoveredStarId(null)}
                className={interactive ? 'cursor-pointer' : undefined}
              >
                {interactive && (
                  <circle cx={star.x} cy={star.y} r="20" fill="transparent" />
                )}

                {isActive && (
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={displayRadius * (isHovered ? 3.2 : 2.5)}
                    fill={nodeHaloColor}
                    fillOpacity={isHovered ? 0.34 : 0.18}
                  />
                )}

                {isActive && isImportantStar && !compact && (
                  <g
                    stroke={isCompleted ? '#FFD166' : '#9B7CFF'}
                    strokeOpacity="0.6"
                    strokeWidth="1.1"
                  >
                    <line
                      x1={star.x - displayRadius * 2.1}
                      y1={star.y}
                      x2={star.x + displayRadius * 2.1}
                      y2={star.y}
                    />
                    <line
                      x1={star.x}
                      y1={star.y - displayRadius * 2.1}
                      x2={star.x}
                      y2={star.y + displayRadius * 2.1}
                    />
                  </g>
                )}

                <circle
                  cx={star.x}
                  cy={star.y}
                  r={displayRadius}
                  fill={nodeCoreColor}
                  fillOpacity={isActive ? 1 : 0.72}
                  filter={isActive && !compact ? `url(#${starBlurId})` : undefined}
                />

                {isActive &&
                  ((showLabels && Boolean(star.label)) || isHovered) &&
                  !compact && (
                    <g transform={`translate(${star.x + 13}, ${star.y - 12})`}>
                      <rect
                        x="-6"
                        y="-12"
                        width={tooltipLabel.length * 7.2 + 14}
                        height="20"
                        rx="6"
                        fill="#131A2E"
                        fillOpacity="0.94"
                        stroke={isHovered ? '#42E8F5' : 'rgba(155, 124, 255, 0.45)'}
                        strokeWidth="1"
                      />
                      <text
                        x="1"
                        y="1.5"
                        fill="#F4F5FF"
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {tooltipLabel}
                      </text>
                    </g>
                  )}
              </g>
            );
          })}
        </g>

        {/* Coordinate metadata inside SVG frame */}
        {showCoordinates && !compact && (
          <g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#A3AEC9">
            <text x="68" y="76">
              {revealAll ? constellation.coordinates : 'CHART // ENCRYPTED SECTOR'}
            </text>
            <text
              x="932"
              y="76"
              textAnchor="end"
              fill={isCompleted ? '#FFD166' : '#42E8F5'}
            >
              {revealAll ? constellation.latinName.toUpperCase() : 'LIVE PASS-AND-PLAY'}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
