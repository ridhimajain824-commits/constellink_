import { getConstellationById } from '@/data/constellations';
import type { CompletedGameSummary } from '@/types/game';
import { createSeededRng, hashStringToSeed } from '@/utils/prng';

export type WallpaperFormat = 'desktop' | 'mobile';

export function renderWallpaperToDataUrl(
  summary: CompletedGameSummary,
  format: WallpaperFormat = 'desktop',
): string {
  const width = format === 'desktop' ? 1920 : 1080;
  const height = format === 'desktop' ? 1080 : 1920;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable');
  }

  const constellation = getConstellationById(summary.constellationId);
  const seed = hashStringToSeed(`${summary.gameId}:${summary.constellationId}`);
  const rng = createSeededRng(seed);

  // 1. Deep night sky backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#080B12');
  bgGrad.addColorStop(0.55, '#0B0F19');
  bgGrad.addColorStop(1, '#070A10');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Deterministic ambient stars
  const starCount = format === 'desktop' ? 220 : 240;
  for (let i = 0; i < starCount; i += 1) {
    const sx = rng() * width;
    const sy = rng() * height;
    const sr = rng() > 0.88 ? 1.8 : rng() > 0.5 ? 1.1 : 0.7;
    const alpha = 0.14 + rng() * 0.52;
    const tintRoll = rng();
    const rgb =
      tintRoll > 0.85
        ? '168, 184, 255'
        : tintRoll > 0.72
          ? '213, 196, 247'
          : '231, 238, 255';
    ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Constellation viewport transform
  const chartSize = format === 'desktop' ? 780 : 860;
  const chartCenterX = format === 'desktop' ? width * 0.58 : width * 0.5;
  const chartCenterY = format === 'desktop' ? height * 0.5 : height * 0.44;
  const scale = chartSize / 1000;
  const offsetX = chartCenterX - 500 * scale;
  const offsetY = chartCenterY - 400 * scale;

  // Atmospheric glow behind constellation
  const glow = ctx.createRadialGradient(
    chartCenterX,
    chartCenterY,
    20,
    chartCenterX,
    chartCenterY,
    chartSize * 0.48,
  );
  glow.addColorStop(0, 'rgba(168, 184, 255, 0.14)');
  glow.addColorStop(0.5, 'rgba(213, 196, 247, 0.05)');
  glow.addColorStop(1, 'rgba(8, 11, 18, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(chartCenterX, chartCenterY, chartSize * 0.5, 0, Math.PI * 2);
  ctx.fill();

  // Subtle astrolabe circles
  ctx.save();
  ctx.strokeStyle = 'rgba(37, 45, 60, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 8]);
  ctx.beginPath();
  ctx.arc(chartCenterX, chartCenterY, 320 * scale, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(37, 45, 60, 0.4)';
  ctx.beginPath();
  ctx.arc(chartCenterX, chartCenterY, 215 * scale, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Draw silhouette subtly if Path2D is supported
  if (typeof Path2D !== 'undefined' && constellation.silhouettePath) {
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);
    const p2d = new Path2D(constellation.silhouettePath);
    ctx.fillStyle = 'rgba(168, 184, 255, 0.045)';
    ctx.fill(p2d);
    ctx.strokeStyle = 'rgba(213, 196, 247, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 7]);
    ctx.stroke(p2d);
    ctx.restore();
  }

  // Draw unlocked edges (or all if complete)
  const starMap = new Map(constellation.stars.map((s) => [s.id, s]));
  const unlockedMap = new Map(summary.unlockedEdges.map((e) => [e.edgeId, e]));
  const activeStarIds = new Set<string>();

  for (const edge of constellation.edges) {
    const record = unlockedMap.get(edge.id);
    if (!record && summary.status !== 'COMPLETED') continue;
    const from = starMap.get(edge.from);
    const to = starMap.get(edge.to);
    if (!from || !to) continue;

    activeStarIds.add(from.id);
    activeStarIds.add(to.id);

    const x1 = offsetX + from.x * scale;
    const y1 = offsetY + from.y * scale;
    const x2 = offsetX + to.x * scale;
    const y2 = offsetY + to.y * scale;

    const color = record
      ? record.unlockedBy === 1
        ? summary.player1.accentColor
        : summary.player2.accentColor
      : '#A8B8FF';

    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.globalAlpha = 0.92;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Draw stars
  for (const star of constellation.stars) {
    const sx = offsetX + star.x * scale;
    const sy = offsetY + star.y * scale;
    const isActive = summary.status === 'COMPLETED' || activeStarIds.has(star.id);
    const r =
      (star.magnitude === 3 ? 5.5 : star.magnitude === 2 ? 4.2 : 3.2) * (scale * 1.15);

    if (isActive) {
      const starGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 3.4);
      starGlow.addColorStop(0, 'rgba(231, 238, 255, 0.55)');
      starGlow.addColorStop(1, 'rgba(168, 184, 255, 0)');
      ctx.fillStyle = starGlow;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = isActive ? '#E7EEFF' : 'rgba(77, 86, 107, 0.7)';
    ctx.beginPath();
    ctx.arc(sx, sy, isActive ? r : r * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Outer editorial border hairlines
  const pad = format === 'desktop' ? 56 : 52;
  ctx.strokeStyle = 'rgba(37, 45, 60, 0.8)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  // 5. Editorial Typography Metadata
  const textX = pad + 44;
  if (format === 'desktop') {
    ctx.fillStyle = '#727D90';
    ctx.font = '500 15px "IBM Plex Mono", monospace';
    ctx.fillText('CONSTELLINK // CELESTIAL RECORD', textX, pad + 72);

    ctx.fillStyle = '#F1F3F7';
    ctx.font = '400 72px "Instrument Serif", Georgia, serif';
    ctx.fillText(constellation.name, textX, height * 0.41);

    ctx.fillStyle = '#A0A8B8';
    ctx.font = '400 18px "IBM Plex Mono", monospace';
    ctx.fillText(constellation.latinName.toUpperCase(), textX, height * 0.41 + 38);
    ctx.fillStyle = '#727D90';
    ctx.font = '400 15px "IBM Plex Mono", monospace';
    ctx.fillText(constellation.coordinates, textX, height * 0.41 + 66);

    // Players & Score block
    const bottomY = height - pad - 54;
    ctx.fillStyle = '#F1F3F7';
    ctx.font = '600 24px "Space Grotesk", sans-serif';
    ctx.fillText(
      `${summary.player1.name}  &  ${summary.player2.name}`,
      textX,
      bottomY - 46,
    );

    ctx.fillStyle = '#A8B8FF';
    ctx.font = '500 18px "IBM Plex Mono", monospace';
    ctx.fillText(
      `DISCOVERY ${summary.discoveryScorePercent}%  ·  ${summary.unlockedConnections}/${summary.requiredConnections} CONNECTIONS`,
      textX,
      bottomY - 12,
    );

    ctx.fillStyle = '#727D90';
    ctx.font = '400 14px "IBM Plex Mono", monospace';
    ctx.fillText(
      `RECORDED ${new Date(summary.completedAt)
        .toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
        .toUpperCase()}`,
      textX,
      bottomY + 18,
    );
  } else {
    ctx.fillStyle = '#727D90';
    ctx.font = '500 16px "IBM Plex Mono", monospace';
    ctx.fillText('CONSTELLINK // CELESTIAL RECORD', textX, pad + 64);

    const footerStartY = height - pad - 245;
    ctx.fillStyle = '#F1F3F7';
    ctx.font = '400 78px "Instrument Serif", Georgia, serif';
    ctx.fillText(constellation.name, textX, footerStartY);

    ctx.fillStyle = '#A0A8B8';
    ctx.font = '400 18px "IBM Plex Mono", monospace';
    ctx.fillText(
      `${constellation.latinName.toUpperCase()}  ·  ${constellation.coordinates}`,
      textX,
      footerStartY + 38,
    );

    ctx.fillStyle = '#F1F3F7';
    ctx.font = '600 28px "Space Grotesk", sans-serif';
    ctx.fillText(
      `${summary.player1.name}  &  ${summary.player2.name}`,
      textX,
      footerStartY + 110,
    );

    ctx.fillStyle = '#A8B8FF';
    ctx.font = '500 19px "IBM Plex Mono", monospace';
    ctx.fillText(
      `DISCOVERY ${summary.discoveryScorePercent}%  ·  ${summary.unlockedConnections}/${summary.requiredConnections} CONNECTIONS`,
      textX,
      footerStartY + 148,
    );

    ctx.fillStyle = '#727D90';
    ctx.font = '400 15px "IBM Plex Mono", monospace';
    ctx.fillText('Every connection creates a constellation.', textX, footerStartY + 188);
  }

  return canvas.toDataURL('image/png');
}

export function downloadWallpaper(
  summary: CompletedGameSummary,
  format: WallpaperFormat = 'desktop',
): void {
  const constellation = getConstellationById(summary.constellationId);
  const dataUrl = renderWallpaperToDataUrl(summary, format);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `constellink-${constellation.id}-${format}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
