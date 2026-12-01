let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playChime(type: 'connect' | 'miss' | 'complete', enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playTone = (
      freq: number,
      start: number,
      duration: number,
      peakGain: number,
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (type === 'connect') {
      playTone(523.25, now, 0.38, 0.06);
      playTone(783.99, now + 0.09, 0.45, 0.045);
    } else if (type === 'miss') {
      playTone(293.66, now, 0.28, 0.04);
      playTone(261.63, now + 0.08, 0.3, 0.03);
    } else if (type === 'complete') {
      playTone(440, now, 0.55, 0.05);
      playTone(554.37, now + 0.12, 0.6, 0.05);
      playTone(659.25, now + 0.24, 0.75, 0.055);
      playTone(880, now + 0.38, 0.9, 0.05);
    }
  } catch {
    // Audio playback is strictly optional and silent on failure.
  }
}
