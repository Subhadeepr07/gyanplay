import { motion, AnimatePresence } from 'framer-motion';
import { getEncouragement } from '../utils/gameHelpers';
import { useEffect, useState } from 'react';
import Confetti from './Confetti';

const StarReward = ({ stars, xpEarned, onContinue, levelTitle }) => {
  const [animateStars, setAnimateStars] = useState([false, false, false]);
  const encouragement = getEncouragement(stars);

  useEffect(() => {
    // Stagger star animations
    [0, 1, 2].forEach((i) => {
      setTimeout(() => {
        if (i < stars) {
          setAnimateStars((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }
      }, 300 + i * 350);
    });
  }, [stars]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      >
        {stars === 3 && <Confetti />}

        <motion.div
          initial={{ scale: 0.5, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', damping: 18, stiffness: 200 }}
          className="game-card p-8 max-w-sm w-full text-center mx-4"
          style={{
            background: 'linear-gradient(135deg, rgba(15,14,23,0.95) 0%, rgba(40,20,60,0.95) 100%)',
            borderColor: stars === 3 ? 'rgba(255,215,0,0.5)' : 'rgba(255,255,255,0.15)',
          }}
        >
          {/* Level Title */}
          <p className="text-white/60 text-sm mb-2">Level पूरा हुआ!</p>
          <h2 className="text-white font-bold text-xl mb-6">{levelTitle}</h2>

          {/* Stars */}
          <div className="flex justify-center gap-3 mb-6">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -30 }}
                animate={
                  animateStars[i]
                    ? { scale: 1, rotate: 0 }
                    : { scale: 0.4, rotate: 0 }
                }
                transition={
                  animateStars[i]
                    ? { type: 'spring', damping: 8, stiffness: 300, delay: 0 }
                    : {}
                }
                className={`text-5xl ${i < stars ? 'star' : 'star empty'}`}
                style={{ filter: i < stars ? 'drop-shadow(0 0 10px rgba(251,191,36,0.9))' : 'grayscale(1) brightness(0.4)' }}
              >
                ⭐
              </motion.span>
            ))}
          </div>

          {/* Encouragement */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mb-6"
          >
            <p className="text-4xl mb-2">{encouragement.emoji}</p>
            <p className="text-white font-bold text-xl text-hindi mb-1">{encouragement.text}</p>
            <p className="text-white/60 text-sm">{encouragement.en}</p>
          </motion.div>

          {/* XP Earned */}
          {xpEarned > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)' }}
            >
              <span className="text-xl">⚡</span>
              <span className="text-purple-300 font-bold">+{xpEarned} XP मिला!</span>
            </motion.div>
          )}

          {/* Continue Button */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContinue}
            className="btn-primary w-full text-xl"
            id="reward-continue-btn"
          >
            {stars === 0 ? '🔄 दोबारा खेलो' : '➡️ आगे बढ़ो'}
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StarReward;
