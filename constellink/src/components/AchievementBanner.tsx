import { motion } from 'motion/react';
import { Sparkles, Star, Trophy } from 'lucide-react';

interface AchievementBannerProps {
  completed: boolean;
  scorePercent: number;
  reducedMotion?: boolean;
}

/** Gold reward strip shown on the results page. Honours reduced motion. */
export function AchievementBanner({ completed, scorePercent, reducedMotion = false }: AchievementBannerProps) {
  const badges = [
    completed && { icon: Trophy, label: 'Constellation Complete', note: 'Every connection lit' },
    scorePercent >= 80 && { icon: Star, label: 'In Sync', note: `${scorePercent}% discovery score` },
    scorePercent === 100 && { icon: Sparkles, label: 'Perfect Orbit', note: 'No missed guesses' },
  ].filter(Boolean) as { icon: typeof Trophy; label: string; note: string }[];

  if (badges.length === 0) return null;

  return (
    <ul aria-label="Achievements" className="mt-8 flex flex-wrap gap-3">
      {badges.map(({ icon: Icon, label, note }, i) => (
        <motion.li
          key={label}
          initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: reducedMotion ? 0 : 0.35 + i * 0.18, duration: 0.5, ease: 'easeOut' }}
          className="flex items-center gap-3 rounded-xl border border-[rgba(255,209,102,0.4)] bg-[rgba(255,209,102,0.08)] px-4 py-3 shadow-[0_0_28px_rgba(255,209,102,0.14)] backdrop-blur-md"
        >
          <Icon size={18} className="text-[var(--accent-gold)]" aria-hidden="true" />
          <span>
            <span className="block font-heading text-sm font-semibold text-[var(--starlight-white)]">{label}</span>
            <span className="font-data block text-[11px] text-[var(--text-secondary)]">{note}</span>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
