import { createContext, useContext, useState, useCallback } from 'react';
import { calculateStars, calculateXP, getEncouragement } from '../utils/gameHelpers';
import api from '../utils/api';

const GameContext = createContext(null);

export const GameProvider = ({ children }) => {
  const [currentGame, setCurrentGame] = useState(null);
  const [gameResult, setGameResult] = useState(null);
  const [newBadges, setNewBadges] = useState([]);
  const [showReward, setShowReward] = useState(false);

  // ── Start Game ───────────────────────────────────────────────────────────────
  const startGame = useCallback((levelData, questionsData) => {
    setCurrentGame({
      level: levelData,
      questions: questionsData,
      startTime: Date.now(),
      answers: [],
      correctCount: 0,
    });
    setGameResult(null);
    setShowReward(false);
  }, []);

  // ── Submit Game Result ────────────────────────────────────────────────────────
  const submitGame = useCallback(async (correctAnswers, totalQuestions, studentId) => {
    if (!currentGame) return null;

    const timeSpent = Math.round((Date.now() - currentGame.startTime) / 1000);
    const stars = calculateStars(correctAnswers, totalQuestions);
    const xpEarned = calculateXP(stars, currentGame.level.xpReward || 50);
    const encouragement = getEncouragement(stars);

    const result = {
      stars,
      xpEarned,
      correctAnswers,
      totalQuestions,
      timeSpent,
      encouragement,
      levelTitle: currentGame.level.title,
    };

    // Save progress to API
    try {
      await api.post('/progress', {
        levelId: currentGame.level._id,
        subject: currentGame.level.subject,
        classLevel: currentGame.level.classLevel,
        starsEarned: stars,
        xpEarned,
        score: Math.round((correctAnswers / totalQuestions) * 100),
        totalQuestions,
        correctAnswers,
        timeSpent,
        isCompleted: true,
      });

      // Update XP on student
      if (studentId && stars > 0) {
        const xpResponse = await api.patch('/students/xp', {
          xpToAdd: xpEarned,
          correctAnswers,
          starsEarned: stars,
        });
        if (xpResponse.newBadges?.length > 0) {
          setNewBadges(xpResponse.newBadges);
        }
      }
    } catch (err) {
      // Progress may be stored offline via service worker
      console.warn('Progress save failed (offline?):', err.message);
    }

    setGameResult(result);
    setShowReward(true);
    return result;
  }, [currentGame]);

  // ── Clear Game ────────────────────────────────────────────────────────────────
  const clearGame = useCallback(() => {
    setCurrentGame(null);
    setGameResult(null);
    setShowReward(false);
    setNewBadges([]);
  }, []);

  return (
    <GameContext.Provider
      value={{
        currentGame,
        gameResult,
        newBadges,
        showReward,
        startGame,
        submitGame,
        clearGame,
        setShowReward,
        setNewBadges,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
};
