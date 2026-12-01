import { describe, expect, it } from 'vitest';
import { CONSTELLATIONS } from '@/data/constellations';
import { DIFFICULTIES } from '@/data/difficulties';
import { QUESTION_BANK } from '@/data/questions';
import {
  advanceAfterGuess,
  completeReveal,
  computeGameSummary,
  confirmHandoff,
  createNewGame,
  getRouteForPhase,
  skipBonusToReveal,
  skipQuestion,
  startBonusRound,
  submitAnswer,
  submitGuess,
} from '@/engine/gameEngine';
import type { ActiveGameState } from '@/types/game';

function baseParams() {
  return {
    player1: {
      id: 'p1',
      name: 'Aarav',
      avatar: 'moon' as const,
      accentColor: '#A8B8FF',
    },
    player2: {
      id: 'p2',
      name: 'Meera',
      avatar: 'saturn' as const,
      accentColor: '#D5C4F7',
    },
    difficulty: 'easy' as const,
    category: 'mixed' as const,
    constellationMode: 'mystery' as const,
    seedSuffix: 'test-seed',
  };
}

describe('Constellation & Question Bank Integrity', () => {
  it('ensures every constellation has valid star references and matching edge counts', () => {
    for (const c of CONSTELLATIONS) {
      const starIds = new Set(c.stars.map((s) => s.id));
      expect(c.edges.length).toBe(c.requiredConnections);
      expect(c.requiredConnections).toBe(DIFFICULTIES[c.difficulty].requiredConnections);
      for (const edge of c.edges) {
        expect(starIds.has(edge.from)).toBe(true);
        expect(starIds.has(edge.to)).toBe(true);
      }
    }
  });

  it('ensures question bank has at least 12 questions per specific category', () => {
    const counts = new Map<string, number>();
    for (const q of QUESTION_BANK) {
      counts.set(q.category, (counts.get(q.category) ?? 0) + 1);
      expect(q.options).toHaveLength(4);
      expect(q.partnerPrompt).toContain('{name}');
    }
    for (const [, count] of counts) {
      expect(count).toBeGreaterThanOrEqual(12);
    }
  });
});

describe('Constellink Game Engine State Machine', () => {
  it('runs a full happy-path pass-and-play Easy game to COMPLETED', () => {
    let game: ActiveGameState = createNewGame(baseParams());
    expect(game.phase).toBe('HANDOFF_TO_PLAYER_ONE');
    expect(game.questions).toHaveLength(5);
    expect(game.requiredConnections).toBe(6);

    // P1 handoff -> P1 answering
    game = confirmHandoff(game);
    expect(game.phase).toBe('PLAYER_ONE_ANSWERING');

    for (let i = 0; i < 5; i += 1) {
      game = submitAnswer(game, 1, i % 4);
    }
    expect(game.phase).toBe('HANDOFF_TO_PLAYER_TWO');

    // P2 handoff -> P2 answering
    game = confirmHandoff(game);
    expect(game.phase).toBe('PLAYER_TWO_ANSWERING');

    for (let i = 0; i < 5; i += 1) {
      game = submitAnswer(game, 2, (i + 1) % 4);
    }
    expect(game.phase).toBe('HANDOFF_TO_PLAYER_ONE');

    // P1 guessing P2's answers (all 5 right)
    game = confirmHandoff(game);
    expect(game.phase).toBe('PLAYER_ONE_GUESSING');

    for (let i = 0; i < 5; i += 1) {
      const q = game.questions[i];
      const p2Choice = game.player2Answers[q.id].optionIndex;
      game = submitGuess(game, 1, p2Choice);
      game = advanceAfterGuess(game);
    }

    expect(game.phase).toBe('HANDOFF_TO_PLAYER_TWO_GUESSING');
    expect(game.unlockedEdges).toHaveLength(5);

    // P2 guessing P1's answers (gets 3 right, 2 wrong -> total 8 >= 6, still finishes all 5)
    game = confirmHandoff(game);
    expect(game.phase).toBe('PLAYER_TWO_GUESSING');

    for (let i = 0; i < 5; i += 1) {
      const q = game.questions[i];
      const p1Choice = game.player1Answers[q.id].optionIndex;
      const guessOption = i < 3 ? p1Choice : (p1Choice + 1) % 4;
      game = submitGuess(game, 2, guessOption);
      game = advanceAfterGuess(game);
    }

    // Should finish all 5 guesses even though 6th connection unlocked on P2's 1st guess
    expect(game.guesses).toHaveLength(10);
    expect(game.unlockedEdges).toHaveLength(6);
    expect(game.phase).toBe('REVEAL');

    game = completeReveal(game);
    expect(game.phase).toBe('COMPLETED');

    const summary = computeGameSummary(game);
    expect(summary.discoveryScorePercent).toBe(80);
    expect(summary.player1CorrectGuesses).toBe(5);
    expect(summary.player2CorrectGuesses).toBe(3);
    expect(summary.unlockedConnections).toBe(6);
    expect(summary.status).toBe('COMPLETED');
  });

  it('prevents duplicate guess submissions and invalid transitions', () => {
    let game = createNewGame(baseParams());
    game = confirmHandoff(game);
    for (let i = 0; i < 5; i += 1) game = submitAnswer(game, 1, 0);
    game = confirmHandoff(game);
    for (let i = 0; i < 5; i += 1) game = submitAnswer(game, 2, 0);
    game = confirmHandoff(game);

    // Try advancing before submitting guess
    expect(() => advanceAfterGuess(game)).toThrow();

    // Submit guess once, then attempt duplicate submission for same slot
    game = submitGuess(game, 1, 0);
    const afterFirst = game;
    const afterDup = submitGuess(game, 1, 1);
    expect(afterDup.guesses).toHaveLength(1);
    expect(afterDup.unlockedEdges).toHaveLength(afterFirst.unlockedEdges.length);
  });

  it('handles skipping a question consistently for both players, including P2 skip re-answer', () => {
    let game = createNewGame(baseParams());
    game = confirmHandoff(game);

    // P1 skips slot 0
    const initialQ0 = game.questions[0].id;
    game = skipQuestion(game, 1);
    expect(game.questions[0].id).not.toBe(initialQ0);

    for (let i = 0; i < 5; i += 1) game = submitAnswer(game, 1, 1);
    game = confirmHandoff(game);
    expect(game.phase).toBe('PLAYER_TWO_ANSWERING');

    // P2 answers slot 0, then skips slot 1!
    game = submitAnswer(game, 2, 2);
    const oldSlot1Id = game.questions[1].id;
    game = skipQuestion(game, 2);
    expect(game.questions[1].id).not.toBe(oldSlot1Id);
    expect(game.player1Answers[oldSlot1Id]).toBeUndefined();
    expect(game.pendingP1ReanswerIndices).toEqual([1]);

    // P2 finishes slots 1..4
    for (let i = 1; i < 5; i += 1) game = submitAnswer(game, 2, 2);
    expect(game.phase).toBe('HANDOFF_TO_PLAYER_ONE');

    // P1 handoff routes P1 back to answer slot 1 replacement before guessing!
    game = confirmHandoff(game);
    expect(game.phase).toBe('PLAYER_ONE_ANSWERING');
    expect(game.currentQuestionIndex).toBe(1);

    // P1 answers slot 1 replacement -> transitions directly to PLAYER_ONE_GUESSING
    game = submitAnswer(game, 1, 2);
    expect(game.phase).toBe('PLAYER_ONE_GUESSING');
    expect(game.pendingP1ReanswerIndices).toHaveLength(0);
    expect(game.questions.every((q) => Boolean(game.player1Answers[q.id]))).toBe(true);
    expect(game.questions.every((q) => Boolean(game.player2Answers[q.id]))).toBe(true);
  });

  it('supports bonus round completion and partial completion fallback', () => {
    let game = createNewGame(baseParams());
    game = confirmHandoff(game);
    for (let i = 0; i < 5; i += 1) game = submitAnswer(game, 1, 0);
    game = confirmHandoff(game);
    for (let i = 0; i < 5; i += 1) game = submitAnswer(game, 2, 0);
    game = confirmHandoff(game);

    // P1 gets 2/5, P2 gets 2/5 -> 4/6 connections -> enters BONUS_SETUP
    for (let i = 0; i < 5; i += 1) {
      game = submitGuess(game, 1, i < 2 ? 0 : 1);
      game = advanceAfterGuess(game);
    }
    game = confirmHandoff(game);
    for (let i = 0; i < 5; i += 1) {
      game = submitGuess(game, 2, i < 2 ? 0 : 1);
      game = advanceAfterGuess(game);
    }

    expect(game.phase).toBe('BONUS_SETUP');
    expect(game.unlockedEdges).toHaveLength(4);

    // Test skipping bonus to PARTIAL_COMPLETION
    const partialReveal = skipBonusToReveal(game);
    expect(partialReveal.phase).toBe('REVEAL');
    const partialDone = completeReveal(partialReveal);
    expect(partialDone.phase).toBe('PARTIAL_COMPLETION');

    // Test playing bonus round to unlock final 2 connections
    let bonusGame = startBonusRound(game);
    expect(bonusGame.phase).toBe('BONUS_ANSWERING');
    expect(bonusGame.bonusQuestions.length).toBeGreaterThanOrEqual(1);

    bonusGame = confirmHandoff(bonusGame);
    for (let i = 0; i < bonusGame.bonusQuestions.length; i += 1) {
      bonusGame = submitAnswer(bonusGame, 1, 0);
    }
    bonusGame = confirmHandoff(bonusGame);
    for (let i = 0; i < bonusGame.bonusQuestions.length; i += 1) {
      bonusGame = submitAnswer(bonusGame, 2, 0);
    }
    expect(bonusGame.phase).toBe('BONUS_GUESSING');
    bonusGame = confirmHandoff(bonusGame);
    for (let i = 0; i < bonusGame.bonusQuestions.length; i += 1) {
      bonusGame = submitGuess(bonusGame, 1, 0);
      bonusGame = advanceAfterGuess(bonusGame);
    }
    bonusGame = confirmHandoff(bonusGame);
    for (let i = 0; i < bonusGame.bonusQuestions.length; i += 1) {
      bonusGame = submitGuess(bonusGame, 2, 0);
      bonusGame = advanceAfterGuess(bonusGame);
    }

    expect(bonusGame.phase).toBe('REVEAL');
    expect(bonusGame.unlockedEdges).toHaveLength(6);
    bonusGame = completeReveal(bonusGame);
    expect(bonusGame.phase).toBe('COMPLETED');
    expect(getRouteForPhase(bonusGame.phase)).toBe('/results');
  });
});
