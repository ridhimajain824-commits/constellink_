import {
  CONSTELLATIONS,
  getConstellationById,
  getConstellationsForDifficulty,
} from '@/data/constellations';
import { DIFFICULTIES } from '@/data/difficulties';
import { QUESTION_BANK } from '@/data/questions';
import type {
  ActiveGameState,
  CompletedGameSummary,
  ConstellationMode,
  DifficultyId,
  GamePhase,
  GuessRecord,
  PlayerConfig,
  PlayerIndex,
  QuestionCategory,
  QuestionItem,
} from '@/types/game';
import { hashStringToSeed, shuffleWithSeed } from '@/utils/prng';

export interface StartGameParams {
  player1: PlayerConfig;
  player2: PlayerConfig;
  difficulty: DifficultyId;
  category: QuestionCategory;
  constellationMode: ConstellationMode;
  chosenConstellationId?: string;
  completedConstellationIds?: string[];
  nowIso?: string;
  seedSuffix?: string;
}

export function generateGameId(now = Date.now()): string {
  const rand = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0');
  return `cl-${now.toString(36)}-${rand}`;
}

export function selectCompatibleConstellation(
  difficulty: DifficultyId,
  mode: ConstellationMode,
  chosenId?: string,
  completedIds: string[] = [],
  seed = Date.now(),
) {
  const compatible = getConstellationsForDifficulty(difficulty);
  if (mode === 'chosen' && chosenId) {
    const found = compatible.find((c) => c.id === chosenId);
    if (found) return found;
  }

  const uncompleted = compatible.filter((c) => !completedIds.includes(c.id));
  const pool = uncompleted.length > 0 ? uncompleted : compatible;
  const shuffled = shuffleWithSeed(pool, seed);
  return shuffled[0] ?? CONSTELLATIONS[0];
}

export function drawQuestions(
  category: QuestionCategory,
  count: number,
  excludeIds: string[],
  seed: number,
): QuestionItem[] {
  const excluded = new Set(excludeIds);
  const primaryPool =
    category === 'mixed'
      ? QUESTION_BANK.filter((q) => !excluded.has(q.id))
      : QUESTION_BANK.filter((q) => q.category === category && !excluded.has(q.id));

  const shuffledPrimary = shuffleWithSeed(primaryPool, seed);
  if (shuffledPrimary.length >= count) {
    return shuffledPrimary.slice(0, count);
  }

  // Fallback to unused questions from other categories if a single category is exhausted
  const fallbackPool = QUESTION_BANK.filter(
    (q) => !excluded.has(q.id) && !shuffledPrimary.some((p) => p.id === q.id),
  );
  const shuffledFallback = shuffleWithSeed(fallbackPool, seed + 17);
  return [...shuffledPrimary, ...shuffledFallback].slice(0, count);
}

export function createNewGame(params: StartGameParams): ActiveGameState {
  const nowIso = params.nowIso ?? new Date().toISOString();
  const gameId = generateGameId();
  const seed = hashStringToSeed(`${gameId}:${params.seedSuffix ?? nowIso}`);
  const diffConfig = DIFFICULTIES[params.difficulty];

  const constellation = selectCompatibleConstellation(
    params.difficulty,
    params.constellationMode,
    params.chosenConstellationId,
    params.completedConstellationIds,
    seed,
  );

  const questions = drawQuestions(
    params.category,
    diffConfig.questionsPerPlayer,
    [],
    seed + 31,
  );

  return {
    gameId,
    createdAt: nowIso,
    updatedAt: nowIso,
    phase: 'HANDOFF_TO_PLAYER_ONE',
    difficulty: params.difficulty,
    category: params.category,
    constellationMode: params.constellationMode,
    constellationId: constellation.id,
    requiredConnections: constellation.requiredConnections,
    player1: {
      ...params.player1,
      name: params.player1.name.trim() || 'Player 1',
    },
    player2: {
      ...params.player2,
      name: params.player2.name.trim() || 'Player 2',
    },
    questions,
    bonusQuestions: [],
    usedQuestionIds: questions.map((q) => q.id),
    currentQuestionIndex: 0,
    pendingP1ReanswerIndices: [],
    player1Answers: {},
    player2Answers: {},
    player1BonusAnswers: {},
    player2BonusAnswers: {},
    guesses: [],
    unlockedEdges: [],
    bonusTurnPlayer: 1,
    bonusHandoffPending: false,
    lastSavedToUniverse: false,
  };
}

export function getRouteForPhase(phase: GamePhase): string {
  switch (phase) {
    case 'SETUP':
    case 'ABANDONED':
      return '/play';
    case 'HANDOFF_TO_PLAYER_ONE':
    case 'HANDOFF_TO_PLAYER_TWO':
    case 'HANDOFF_TO_PLAYER_TWO_GUESSING':
      return '/game/handoff';
    case 'PLAYER_ONE_ANSWERING':
    case 'PLAYER_TWO_ANSWERING':
      return '/game/answer';
    case 'PLAYER_ONE_GUESSING':
    case 'PLAYER_TWO_GUESSING':
    case 'BONUS_SETUP':
      return '/game/guess';
    case 'BONUS_ANSWERING':
      return '/game/answer';
    case 'BONUS_GUESSING':
      return '/game/guess';
    case 'REVEAL':
      return '/game/reveal';
    case 'COMPLETED':
    case 'PARTIAL_COMPLETION':
      return '/results';
  }
}

export function isHandoffPhase(game: ActiveGameState): boolean {
  if (
    game.phase === 'HANDOFF_TO_PLAYER_ONE' ||
    game.phase === 'HANDOFF_TO_PLAYER_TWO' ||
    game.phase === 'HANDOFF_TO_PLAYER_TWO_GUESSING'
  ) {
    return true;
  }
  if (
    (game.phase === 'BONUS_ANSWERING' || game.phase === 'BONUS_GUESSING') &&
    game.bonusHandoffPending
  ) {
    return true;
  }
  return false;
}

export function getHandoffTargetPlayer(game: ActiveGameState): PlayerIndex {
  if (game.phase === 'HANDOFF_TO_PLAYER_ONE') return 1;
  if (
    game.phase === 'HANDOFF_TO_PLAYER_TWO' ||
    game.phase === 'HANDOFF_TO_PLAYER_TWO_GUESSING'
  ) {
    return 2;
  }
  return game.bonusTurnPlayer;
}

export function getHandoffNextKind(
  game: ActiveGameState,
): 'answering' | 'guessing' | 'reanswering' {
  if (game.phase === 'HANDOFF_TO_PLAYER_ONE') {
    const p1AnsweredAll = game.questions.every((q) => Boolean(game.player1Answers[q.id]));
    if (game.pendingP1ReanswerIndices.length > 0) return 'reanswering';
    if (!p1AnsweredAll) return 'answering';
    return 'guessing';
  }
  if (game.phase === 'HANDOFF_TO_PLAYER_TWO') return 'answering';
  if (game.phase === 'HANDOFF_TO_PLAYER_TWO_GUESSING') return 'guessing';
  if (game.phase === 'BONUS_ANSWERING') return 'answering';
  return 'guessing';
}

export function confirmHandoff(
  game: ActiveGameState,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  if (game.phase === 'HANDOFF_TO_PLAYER_ONE') {
    if (game.pendingP1ReanswerIndices.length > 0) {
      return {
        ...game,
        updatedAt: nowIso,
        phase: 'PLAYER_ONE_ANSWERING',
        currentQuestionIndex: game.pendingP1ReanswerIndices[0],
      };
    }

    const firstUnansweredIndex = game.questions.findIndex(
      (q) => !game.player1Answers[q.id],
    );
    if (firstUnansweredIndex !== -1) {
      return {
        ...game,
        updatedAt: nowIso,
        phase: 'PLAYER_ONE_ANSWERING',
        currentQuestionIndex: firstUnansweredIndex,
      };
    }

    return {
      ...game,
      updatedAt: nowIso,
      phase: 'PLAYER_ONE_GUESSING',
      currentQuestionIndex: 0,
    };
  }

  if (game.phase === 'HANDOFF_TO_PLAYER_TWO') {
    return {
      ...game,
      updatedAt: nowIso,
      phase: 'PLAYER_TWO_ANSWERING',
      currentQuestionIndex: 0,
    };
  }

  if (game.phase === 'HANDOFF_TO_PLAYER_TWO_GUESSING') {
    return {
      ...game,
      updatedAt: nowIso,
      phase: 'PLAYER_TWO_GUESSING',
      currentQuestionIndex: 0,
    };
  }

  if (
    (game.phase === 'BONUS_ANSWERING' || game.phase === 'BONUS_GUESSING') &&
    game.bonusHandoffPending
  ) {
    return {
      ...game,
      updatedAt: nowIso,
      bonusHandoffPending: false,
      currentQuestionIndex: 0,
    };
  }

  return game;
}

export function submitAnswer(
  game: ActiveGameState,
  player: PlayerIndex,
  optionIndex: number,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  if (optionIndex < 0 || optionIndex > 3) {
    throw new Error('Invalid option index');
  }

  if (game.phase === 'PLAYER_ONE_ANSWERING' && player === 1) {
    const question = game.questions[game.currentQuestionIndex];
    if (!question) throw new Error('Question index out of bounds');

    const nextAnswers = {
      ...game.player1Answers,
      [question.id]: {
        questionId: question.id,
        optionIndex,
        answeredAt: nowIso,
      },
    };

    // Check if we are in a P1 re-answer flow after P2 skipped a question
    const remainingReanswers = game.pendingP1ReanswerIndices.filter(
      (idx) => idx !== game.currentQuestionIndex,
    );

    const p2AlreadyAnsweredAll = game.questions.every(
      (q) => Boolean(nextAnswers[q.id]) && Boolean(game.player2Answers[q.id]),
    );

    if (game.pendingP1ReanswerIndices.length > 0) {
      if (remainingReanswers.length > 0) {
        return {
          ...game,
          updatedAt: nowIso,
          player1Answers: nextAnswers,
          pendingP1ReanswerIndices: remainingReanswers,
          currentQuestionIndex: remainingReanswers[0],
        };
      }
      if (p2AlreadyAnsweredAll) {
        return {
          ...game,
          updatedAt: nowIso,
          player1Answers: nextAnswers,
          pendingP1ReanswerIndices: [],
          phase: 'PLAYER_ONE_GUESSING',
          currentQuestionIndex: 0,
        };
      }
    }

    const nextIndex = game.currentQuestionIndex + 1;
    if (nextIndex < game.questions.length) {
      return {
        ...game,
        updatedAt: nowIso,
        player1Answers: nextAnswers,
        pendingP1ReanswerIndices: remainingReanswers,
        currentQuestionIndex: nextIndex,
      };
    }

    return {
      ...game,
      updatedAt: nowIso,
      player1Answers: nextAnswers,
      pendingP1ReanswerIndices: [],
      phase: 'HANDOFF_TO_PLAYER_TWO',
      currentQuestionIndex: 0,
    };
  }

  if (game.phase === 'PLAYER_TWO_ANSWERING' && player === 2) {
    const question = game.questions[game.currentQuestionIndex];
    if (!question) throw new Error('Question index out of bounds');

    const nextAnswers = {
      ...game.player2Answers,
      [question.id]: {
        questionId: question.id,
        optionIndex,
        answeredAt: nowIso,
      },
    };

    const nextIndex = game.currentQuestionIndex + 1;
    if (nextIndex < game.questions.length) {
      return {
        ...game,
        updatedAt: nowIso,
        player2Answers: nextAnswers,
        currentQuestionIndex: nextIndex,
      };
    }

    return {
      ...game,
      updatedAt: nowIso,
      player2Answers: nextAnswers,
      phase: 'HANDOFF_TO_PLAYER_ONE',
      currentQuestionIndex: 0,
    };
  }

  if (
    game.phase === 'BONUS_ANSWERING' &&
    !game.bonusHandoffPending &&
    game.bonusTurnPlayer === player
  ) {
    const question = game.bonusQuestions[game.currentQuestionIndex];
    if (!question) throw new Error('Bonus question index out of bounds');

    const entry = {
      questionId: question.id,
      optionIndex,
      answeredAt: nowIso,
    };

    const nextP1Bonus =
      player === 1
        ? { ...game.player1BonusAnswers, [question.id]: entry }
        : game.player1BonusAnswers;
    const nextP2Bonus =
      player === 2
        ? { ...game.player2BonusAnswers, [question.id]: entry }
        : game.player2BonusAnswers;

    const nextIndex = game.currentQuestionIndex + 1;
    if (nextIndex < game.bonusQuestions.length) {
      return {
        ...game,
        updatedAt: nowIso,
        player1BonusAnswers: nextP1Bonus,
        player2BonusAnswers: nextP2Bonus,
        currentQuestionIndex: nextIndex,
      };
    }

    if (player === 1) {
      return {
        ...game,
        updatedAt: nowIso,
        player1BonusAnswers: nextP1Bonus,
        bonusTurnPlayer: 2,
        bonusHandoffPending: true,
        currentQuestionIndex: 0,
      };
    }

    return {
      ...game,
      updatedAt: nowIso,
      player2BonusAnswers: nextP2Bonus,
      phase: 'BONUS_GUESSING',
      bonusTurnPlayer: 1,
      bonusHandoffPending: true,
      currentQuestionIndex: 0,
    };
  }

  throw new Error(`Cannot submit answer for player ${player} in phase ${game.phase}`);
}

export function skipQuestion(
  game: ActiveGameState,
  player: PlayerIndex,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  const isP1 = game.phase === 'PLAYER_ONE_ANSWERING' && player === 1;
  const isP2 = game.phase === 'PLAYER_TWO_ANSWERING' && player === 2;
  if (!isP1 && !isP2) {
    throw new Error(`Cannot skip question for player ${player} in phase ${game.phase}`);
  }

  const slotIndex = game.currentQuestionIndex;
  const oldQuestion = game.questions[slotIndex];
  if (!oldQuestion) throw new Error('No active question to skip');

  const seed = hashStringToSeed(
    `${game.gameId}:skip:${slotIndex}:${game.usedQuestionIds.length}`,
  );
  const replacement = drawQuestions(game.category, 1, game.usedQuestionIds, seed)[0];
  if (!replacement) {
    // Exhausted entire bank; cannot replace
    return game;
  }

  const updatedQuestions = [...game.questions];
  updatedQuestions[slotIndex] = replacement;

  const updatedP1Answers = { ...game.player1Answers };
  delete updatedP1Answers[oldQuestion.id];

  const updatedP2Answers = { ...game.player2Answers };
  delete updatedP2Answers[oldQuestion.id];

  // If Player 2 skips, invalidate Player 1's old answer and require Player 1 to answer the replacement
  const updatedPendingReanswers = isP2
    ? Array.from(new Set([...game.pendingP1ReanswerIndices, slotIndex])).sort(
        (a, b) => a - b,
      )
    : game.pendingP1ReanswerIndices;

  return {
    ...game,
    updatedAt: nowIso,
    questions: updatedQuestions,
    usedQuestionIds: [...game.usedQuestionIds, replacement.id],
    player1Answers: updatedP1Answers,
    player2Answers: updatedP2Answers,
    pendingP1ReanswerIndices: updatedPendingReanswers,
  };
}

export function getGuessForCurrentSlot(game: ActiveGameState): GuessRecord | undefined {
  const isBonus = game.phase === 'BONUS_GUESSING';
  const guesser: PlayerIndex =
    game.phase === 'PLAYER_ONE_GUESSING'
      ? 1
      : game.phase === 'PLAYER_TWO_GUESSING'
        ? 2
        : game.bonusTurnPlayer;

  const list = isBonus ? game.bonusQuestions : game.questions;
  const question = list[game.currentQuestionIndex];
  if (!question) return undefined;

  return game.guesses.find(
    (g) => g.questionId === question.id && g.guesser === guesser && g.isBonus === isBonus,
  );
}

export function submitGuess(
  game: ActiveGameState,
  guesser: PlayerIndex,
  selectedOptionIndex: number,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  if (selectedOptionIndex < 0 || selectedOptionIndex > 3) {
    throw new Error('Invalid option index');
  }

  const isP1Base = game.phase === 'PLAYER_ONE_GUESSING' && guesser === 1;
  const isP2Base = game.phase === 'PLAYER_TWO_GUESSING' && guesser === 2;
  const isBonus =
    game.phase === 'BONUS_GUESSING' &&
    !game.bonusHandoffPending &&
    game.bonusTurnPlayer === guesser;

  if (!isP1Base && !isP2Base && !isBonus) {
    throw new Error(`Cannot submit guess for player ${guesser} in phase ${game.phase}`);
  }

  const questionList = isBonus ? game.bonusQuestions : game.questions;
  const question = questionList[game.currentQuestionIndex];
  if (!question) throw new Error('Question index out of bounds');

  // Prevent duplicate guess submissions
  const existing = game.guesses.find(
    (g) => g.questionId === question.id && g.guesser === guesser && g.isBonus === isBonus,
  );
  if (existing) {
    return game;
  }

  const target: PlayerIndex = guesser === 1 ? 2 : 1;
  const targetAnswerMap = isBonus
    ? target === 1
      ? game.player1BonusAnswers
      : game.player2BonusAnswers
    : target === 1
      ? game.player1Answers
      : game.player2Answers;

  const actualEntry = targetAnswerMap[question.id];
  if (!actualEntry) {
    throw new Error(`Missing target answer for question ${question.id}`);
  }

  const isCorrect = selectedOptionIndex === actualEntry.optionIndex;
  const constellation = getConstellationById(game.constellationId);

  let nextUnlockedEdges = game.unlockedEdges;
  let unlockedEdgeId: string | null = null;

  if (isCorrect && game.unlockedEdges.length < constellation.edges.length) {
    const unlockedIds = new Set(game.unlockedEdges.map((e) => e.edgeId));
    const orderedEdges = [...constellation.edges].sort((a, b) => a.order - b.order);
    const nextEdge = orderedEdges.find((e) => !unlockedIds.has(e.id));
    if (nextEdge) {
      unlockedEdgeId = nextEdge.id;
      nextUnlockedEdges = [
        ...game.unlockedEdges,
        {
          edgeId: nextEdge.id,
          unlockedBy: guesser,
          questionId: question.id,
          order: game.unlockedEdges.length + 1,
        },
      ];
    }
  }

  const guessRecord: GuessRecord = {
    questionId: question.id,
    guesser,
    target,
    selectedOptionIndex,
    actualOptionIndex: actualEntry.optionIndex,
    isCorrect,
    isBonus,
    unlockedEdgeId,
    submittedAt: nowIso,
  };

  return {
    ...game,
    updatedAt: nowIso,
    guesses: [...game.guesses, guessRecord],
    unlockedEdges: nextUnlockedEdges,
  };
}

export function advanceAfterGuess(
  game: ActiveGameState,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  const currentGuess = getGuessForCurrentSlot(game);
  if (!currentGuess) {
    throw new Error('Cannot advance before submitting current guess');
  }

  if (game.phase === 'PLAYER_ONE_GUESSING') {
    const nextIdx = game.currentQuestionIndex + 1;
    if (nextIdx < game.questions.length) {
      return {
        ...game,
        updatedAt: nowIso,
        currentQuestionIndex: nextIdx,
      };
    }
    return {
      ...game,
      updatedAt: nowIso,
      phase: 'HANDOFF_TO_PLAYER_TWO_GUESSING',
      currentQuestionIndex: 0,
    };
  }

  if (game.phase === 'PLAYER_TWO_GUESSING') {
    const nextIdx = game.currentQuestionIndex + 1;
    if (nextIdx < game.questions.length) {
      return {
        ...game,
        updatedAt: nowIso,
        currentQuestionIndex: nextIdx,
      };
    }

    const isComplete = game.unlockedEdges.length >= game.requiredConnections;
    if (isComplete) {
      return {
        ...game,
        updatedAt: nowIso,
        phase: 'REVEAL',
        currentQuestionIndex: 0,
      };
    }

    const remainingNeeded = game.requiredConnections - game.unlockedEdges.length;
    const availableCount = QUESTION_BANK.length - game.usedQuestionIds.length;
    if (remainingNeeded > 0 && availableCount > 0) {
      return {
        ...game,
        updatedAt: nowIso,
        phase: 'BONUS_SETUP',
        currentQuestionIndex: 0,
      };
    }

    return {
      ...game,
      updatedAt: nowIso,
      phase: 'REVEAL',
      currentQuestionIndex: 0,
    };
  }

  if (game.phase === 'BONUS_GUESSING') {
    const nextIdx = game.currentQuestionIndex + 1;
    if (nextIdx < game.bonusQuestions.length) {
      return {
        ...game,
        updatedAt: nowIso,
        currentQuestionIndex: nextIdx,
      };
    }

    if (game.bonusTurnPlayer === 1) {
      return {
        ...game,
        updatedAt: nowIso,
        bonusTurnPlayer: 2,
        bonusHandoffPending: true,
        currentQuestionIndex: 0,
      };
    }

    return {
      ...game,
      updatedAt: nowIso,
      phase: 'REVEAL',
      bonusHandoffPending: false,
      currentQuestionIndex: 0,
    };
  }

  return game;
}

export function startBonusRound(
  game: ActiveGameState,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  if (game.phase !== 'BONUS_SETUP') {
    throw new Error(`Cannot start bonus round from phase ${game.phase}`);
  }

  const remainingConnections = Math.max(
    1,
    game.requiredConnections - game.unlockedEdges.length,
  );
  // Each question produces 2 guesses (one per player), so ceil(remaining/2) gives enough chances
  const bonusPerPlayer = Math.min(3, Math.max(1, Math.ceil(remainingConnections / 2)));
  const seed = hashStringToSeed(`${game.gameId}:bonus:${game.usedQuestionIds.length}`);
  const drawn = drawQuestions(game.category, bonusPerPlayer, game.usedQuestionIds, seed);

  if (drawn.length === 0) {
    return {
      ...game,
      updatedAt: nowIso,
      phase: 'REVEAL',
    };
  }

  return {
    ...game,
    updatedAt: nowIso,
    phase: 'BONUS_ANSWERING',
    bonusQuestions: drawn,
    usedQuestionIds: [...game.usedQuestionIds, ...drawn.map((q) => q.id)],
    bonusTurnPlayer: 1,
    bonusHandoffPending: true,
    currentQuestionIndex: 0,
  };
}

export function skipBonusToReveal(
  game: ActiveGameState,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  if (game.phase !== 'BONUS_SETUP') {
    throw new Error(`Cannot skip bonus from phase ${game.phase}`);
  }
  return {
    ...game,
    updatedAt: nowIso,
    phase: 'REVEAL',
    currentQuestionIndex: 0,
  };
}

export function completeReveal(
  game: ActiveGameState,
  nowIso = new Date().toISOString(),
): ActiveGameState {
  if (game.phase !== 'REVEAL') {
    throw new Error(`Cannot complete reveal from phase ${game.phase}`);
  }
  const isComplete = game.unlockedEdges.length >= game.requiredConnections;
  return {
    ...game,
    updatedAt: nowIso,
    phase: isComplete ? 'COMPLETED' : 'PARTIAL_COMPLETION',
  };
}

export function computeGameSummary(game: ActiveGameState): CompletedGameSummary {
  const baseGuesses = game.guesses.filter((g) => !g.isBonus);
  const bonusGuesses = game.guesses.filter((g) => g.isBonus);
  const correctBaseGuesses = baseGuesses.filter((g) => g.isCorrect).length;
  const correctBonusGuesses = bonusGuesses.filter((g) => g.isCorrect).length;

  const totalBaseGuesses = baseGuesses.length || game.questions.length * 2;
  const discoveryScorePercent =
    totalBaseGuesses > 0 ? Math.round((correctBaseGuesses / totalBaseGuesses) * 100) : 0;

  const isComplete = game.unlockedEdges.length >= game.requiredConnections;

  return {
    gameId: game.gameId,
    completedAt: game.updatedAt,
    status: isComplete ? 'COMPLETED' : 'PARTIAL_COMPLETION',
    difficulty: game.difficulty,
    category: game.category,
    constellationMode: game.constellationMode,
    constellationId: game.constellationId,
    player1: game.player1,
    player2: game.player2,
    totalBaseGuesses,
    correctBaseGuesses,
    totalBonusGuesses: bonusGuesses.length,
    correctBonusGuesses,
    player1CorrectGuesses: game.guesses.filter((g) => g.guesser === 1 && g.isCorrect)
      .length,
    player2CorrectGuesses: game.guesses.filter((g) => g.guesser === 2 && g.isCorrect)
      .length,
    unlockedConnections: game.unlockedEdges.length,
    requiredConnections: game.requiredConnections,
    discoveryScorePercent,
    unlockedEdges: game.unlockedEdges,
  };
}
