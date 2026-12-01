import type { DifficultyConfig, DifficultyId, QuestionCategory } from '@/types/game';

export const DIFFICULTIES: Record<DifficultyId, DifficultyConfig> = {
  easy: {
    id: 'easy',
    name: 'First Light',
    subtitle: 'Easy',
    questionsPerPlayer: 5,
    requiredConnections: 6,
    description:
      'An approachable evening sky. Five personal questions each and six connections to illuminate the pattern.',
  },
  medium: {
    id: 'medium',
    name: 'Deep Orbit',
    subtitle: 'Medium',
    questionsPerPlayer: 7,
    requiredConnections: 9,
    description:
      'A balanced celestial passage. Seven personal questions each and nine connections to complete the chart.',
  },
  hard: {
    id: 'hard',
    name: 'Beyond the Stars',
    subtitle: 'Hard',
    questionsPerPlayer: 10,
    requiredConnections: 12,
    description:
      'An intricate deep-sky expedition. Ten personal questions each and twelve connections to reveal the whole figure.',
  },
};

export const DIFFICULTY_LIST: DifficultyConfig[] = [
  DIFFICULTIES.easy,
  DIFFICULTIES.medium,
  DIFFICULTIES.hard,
];

export interface CategoryMeta {
  id: QuestionCategory;
  label: string;
  description: string;
}

export const QUESTION_CATEGORIES: CategoryMeta[] = [
  {
    id: 'mixed',
    label: 'Mixed',
    description: 'A balanced curation drawn across all themes.',
  },
  {
    id: 'food_drinks',
    label: 'Food and drinks',
    description: 'Comfort cravings, rituals, and late-night tastes.',
  },
  {
    id: 'music',
    label: 'Music',
    description: 'Soundtracks, moods, and unforgettable live moments.',
  },
  {
    id: 'movies',
    label: 'Movies',
    description: 'Cinema staples, genres, and storytelling instincts.',
  },
  {
    id: 'travel',
    label: 'Travel',
    description: 'Escapes, landscapes, and how you move through the world.',
  },
  {
    id: 'hobbies',
    label: 'Hobbies',
    description: 'Craft, curiosity, and unhurried weekend pursuits.',
  },
  {
    id: 'daily_habits',
    label: 'Daily habits',
    description: 'Mornings, rhythms, and quiet everyday patterns.',
  },
  {
    id: 'preferences',
    label: 'Preferences',
    description: 'Instinctive choices between textures, seasons, and pace.',
  },
  {
    id: 'creative_scenarios',
    label: 'Creative scenarios',
    description: 'Playful hypotheticals and imaginative detours.',
  },
];
