import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useSWR from 'swr';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import { swrFetcher } from '../utils/api';
import { SUBJECT_CONFIG, formatTime } from '../utils/gameHelpers';
import StarReward from '../components/StarReward';
import BadgeNotification from '../components/BadgeNotification';
import LoadingSkeleton from '../components/LoadingSkeleton';
import toast from 'react-hot-toast';

// Lazy-load game components
const MathsPuzzle = lazy(() => import('../components/games/MathsPuzzle'));
const ScienceQuiz = lazy(() => import('../components/games/ScienceQuiz'));
const EnglishGame = lazy(() => import('../components/games/EnglishGame'));
const SocialScienceQuiz = lazy(() => import('../components/games/SocialScienceQuiz'));

const getGameComponent = (subject, questionType) => {
  switch (subject) {
    case 'Maths': return MathsPuzzle;
    case 'Science': return ScienceQuiz;
    case 'English': return EnglishGame;
    case 'Social Science': return SocialScienceQuiz;
    default: return ScienceQuiz;
  }
};

const LevelPage = () => {
  const { id: levelId } = useParams();
  const [searchParams] = useSearchParams();
  const subjectName = searchParams.get('subject') || 'Science';
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const { startGame, submitGame, gameResult, showReward, clearGame, newBadges, setNewBadges } = useGame();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [startTime] = useState(Date.now());
  const [shownBadgeIndex, setShownBadgeIndex] = useState(0);

  const { data, isLoading } = useSWR(
    levelId ? `/subjects/levels/${levelId}` : null,
    swrFetcher,
    { revalidateOnFocus: false }
  );

  const level = data?.level;
  const questions = data?.questions || [];
  const config = SUBJECT_CONFIG[subjectName] || SUBJECT_CONFIG['Science'];

  // Start game when data loads
  useEffect(() => {
    if (level && questions.length > 0) {
      startGame(level, questions);
    }
  }, [level?._id, questions.length]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex) / questions.length) * 100 : 0;

  const handleAnswer = useCallback(
    (answer) => {
      if (answered) return;
      setSelectedAnswer(answer);
      setAnswered(true);

      const isCorrect = String(answer).toLowerCase() === String(currentQuestion?.correctAnswer).toLowerCase();
      if (isCorrect) {
        setCorrectCount((c) => c + 1);
      }
    },
    [answered, currentQuestion]
  );

  const handleNext = useCallback(async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      // Game complete
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      const result = await submitGame(correctCount, questions.length, user?._id);
      if (result) {
        updateUser({ xp: (user?.xp || 0) + (result.xpEarned || 0), totalStars: (user?.totalStars || 0) + result.stars });
      }
    }
  }, [currentQuestionIndex, questions.length, correctCount, startTime, submitGame, user, updateUser]);

  const handleContinue = useCallback(() => {
    clearGame();
    navigate(-1);
  }, [clearGame, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen p-5 max-w-md mx-auto" style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 100%)' }}>
        <div className="pt-16">
          <LoadingSkeleton type="question" />
        </div>
      </div>
    );
  }

  if (!level || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f0e17' }}>
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-white">Level नहीं मिला।</p>
          <button onClick={() => navigate(-1)} className="btn-secondary mt-4">← वापस जाओ</button>
        </div>
      </div>
    );
  }

  const GameComponent = getGameComponent(subjectName, currentQuestion?.type);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 100%)' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-20 px-4 py-3 safe-top"
        style={{ background: 'rgba(15,14,23,0.9)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <button
              id="level-back-btn"
              onClick={() => { clearGame(); navigate(-1); }}
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            >
              ←
            </button>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">{level.title}</p>
              <p className="text-white/50 text-xs">{subjectName} • Level {level.levelNumber}</p>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <span className="text-green-400 font-bold">{correctCount}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">{questions.length}</span>
              <span className="ml-1 text-white/40">✓</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${config.color}, ${config.color}aa)` }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-white/40 text-xs">Q {currentQuestionIndex + 1} / {questions.length}</span>
            <span className="text-white/40 text-xs">⏱ {formatTime(Math.round((Date.now() - startTime) / 1000))}</span>
          </div>
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 overflow-y-auto px-4 py-5 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            <Suspense fallback={<LoadingSkeleton type="question" />}>
              <GameComponent
                question={currentQuestion}
                onAnswer={handleAnswer}
                answered={answered}
                selectedAnswer={selectedAnswer}
              />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Next Button */}
      {answered && !showReward && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 pb-6 pt-2 max-w-md mx-auto w-full safe-bottom"
        >
          <button
            id="next-question-btn"
            onClick={handleNext}
            className="btn-primary w-full text-xl"
            style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color}cc)` }}
          >
            {currentQuestionIndex < questions.length - 1 ? '➡️ अगला सवाल' : '🏁 खत्म करो!'}
          </button>
        </motion.div>
      )}

      {/* Star Reward Overlay */}
      {showReward && gameResult && (
        <StarReward
          stars={gameResult.stars}
          xpEarned={gameResult.xpEarned}
          levelTitle={level.title}
          onContinue={handleContinue}
        />
      )}

      {/* Badge Notifications */}
      {newBadges.length > 0 && shownBadgeIndex < newBadges.length && (
        <BadgeNotification
          badgeName={newBadges[shownBadgeIndex]}
          onClose={() => {
            if (shownBadgeIndex < newBadges.length - 1) {
              setShownBadgeIndex((i) => i + 1);
            } else {
              setNewBadges([]);
              setShownBadgeIndex(0);
            }
          }}
        />
      )}
    </div>
  );
};

export default LevelPage;
