export type GamePhase =
  | 'SETUP'
  | 'PLAYER_ONE_ANSWERING'
  | 'HANDOFF_TO_PLAYER_TWO'
  | 'PLAYER_TWO_ANSWERING'
  | 'HANDOFF_TO_PLAYER_ONE'
  | 'PLAYER_ONE_GUESSING'
  | 'HANDOFF_TO_PLAYER_TWO_GUESSING'
  | 'PLAYER_TWO_GUESSING'
  | 'BONUS_SETUP'
  | 'BONUS_ANSWERING'
  | 'BONUS_GUESSING'
  | 'REVEAL'
  | 'COMPLETED'
  | 'PARTIAL_COMPLETION'
  | 'ABANDONED';

export type DifficultyId = 'easy' | 'medium' | 'hard';

export interface DifficultyConfig {
  id: DifficultyId;
  name: string;
  subtitle: string;
  questionsPerPlayer: number;
  requiredConnections: number;
  description: string;
}

export type QuestionCategory =
  | 'mixed'
  | 'food_drinks'
  | 'music'
  | 'movies'
  | 'travel'
  | 'hobbies'
  | 'daily_habits'
  | 'preferences'
  | 'creative_scenarios';

export type SpecificCategory = Exclude<QuestionCategory, 'mixed'>;

export type AvatarId =
  'moon' | 'saturn' | 'eclipse' | 'comet' | 'nebula' | 'orbit' | 'star' | 'meteor';

export type ConstellationMode = 'mystery' | 'chosen';

export type PlayerIndex = 1 | 2;

export interface PlayerConfig {
  id: string;
  name: string;
  avatar: AvatarId;
  accentColor: string;
}

export interface LocalProfile {
  id: string;
  name: string;
  avatar: AvatarId;
  accentColor: string;
  gamesPlayed: number;
  lastUsedAt: string;
}

export interface QuestionItem {
  id: string;
  category: SpecificCategory;
  prompt: string;
  partnerPrompt: string;
  options: [string, string, string, string];
}

export interface ConstellationStar {
  id: string;
  x: number;
  y: number;
  magnitude: 1 | 2 | 3;
  label?: string;
}

export interface ConstellationEdge {
  id: string;
  from: string;
  to: string;
  order: number;
}

export interface ConstellationDesign {
  id: string;
  name: string;
  latinName: string;
  difficulty: DifficultyId;
  requiredConnections: number;
  themeTag: string;
  lore: string;
  coordinates: string;
  stars: ConstellationStar[];
  edges: ConstellationEdge[];
  silhouettePath: string;
}

export interface AnswerEntry {
  questionId: string;
  optionIndex: number;
  answeredAt: string;
}

export interface GuessRecord {
  questionId: string;
  guesser: PlayerIndex;
  target: PlayerIndex;
  selectedOptionIndex: number;
  actualOptionIndex: number;
  isCorrect: boolean;
  isBonus: boolean;
  unlockedEdgeId: string | null;
  submittedAt: string;
}

export interface UnlockedEdgeRecord {
  edgeId: string;
  unlockedBy: PlayerIndex;
  questionId: string;
  order: number;
}

export interface ActiveGameState {
  gameId: string;
  createdAt: string;
  updatedAt: string;
  phase: GamePhase;
  difficulty: DifficultyId;
  category: QuestionCategory;
  constellationMode: ConstellationMode;
  constellationId: string;
  requiredConnections: number;
  player1: PlayerConfig;
  player2: PlayerConfig;
  questions: QuestionItem[];
  bonusQuestions: QuestionItem[];
  usedQuestionIds: string[];
  currentQuestionIndex: number;
  pendingP1ReanswerIndices: number[];
  player1Answers: Record<string, AnswerEntry>;
  player2Answers: Record<string, AnswerEntry>;
  player1BonusAnswers: Record<string, AnswerEntry>;
  player2BonusAnswers: Record<string, AnswerEntry>;
  guesses: GuessRecord[];
  unlockedEdges: UnlockedEdgeRecord[];
  bonusTurnPlayer: PlayerIndex;
  bonusHandoffPending: boolean;
  lastSavedToUniverse: boolean;
}

export interface CompletedGameSummary {
  gameId: string;
  completedAt: string;
  status: 'COMPLETED' | 'PARTIAL_COMPLETION';
  difficulty: DifficultyId;
  category: QuestionCategory;
  constellationMode: ConstellationMode;
  constellationId: string;
  player1: PlayerConfig;
  player2: PlayerConfig;
  totalBaseGuesses: number;
  correctBaseGuesses: number;
  totalBonusGuesses: number;
  correctBonusGuesses: number;
  player1CorrectGuesses: number;
  player2CorrectGuesses: number;
  unlockedConnections: number;
  requiredConnections: number;
  discoveryScorePercent: number;
  unlockedEdges: UnlockedEdgeRecord[];
}

export interface AppSettings {
  soundEnabled: boolean;
  reducedMotion: boolean;
  showCoordinates: boolean;
  confirmBeforeAbandon: boolean;
}
