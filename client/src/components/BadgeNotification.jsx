import { motion, AnimatePresence } from 'framer-motion';
import { BADGE_INFO } from '../utils/gameHelpers';
import { useEffect } from 'react';

const BadgeNotification = ({ badgeName, onClose }) => {
  const badge = BADGE_INFO[badgeName] || {
    name: badgeName,
    nameHindi: badgeName,
    emoji: '🏆',
    desc: 'New badge earned!',
  };

  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 300, opacity: 0 }}
        transition={{ type: 'spring', damping: 20 }}
        className="fixed top-4 right-4 z-50 max-w-xs w-full"
        onClick={onClose}
      >
        <div
          className="rounded-2xl p-4 flex items-center gap-3 shadow-2xl cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.1))',
            border: '1px solid rgba(255,215,0,0.4)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <motion.span
            animate={{ rotate: [0, -20, 20, -10, 10, 0] }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl flex-shrink-0"
          >
            {badge.emoji}
          </motion.span>
          <div>
            <p className="text-yellow-300 font-bold text-sm">🏆 नया Badge मिला!</p>
            <p className="text-white font-bold">{badge.nameHindi}</p>
            <p className="text-white/60 text-xs">{badge.desc}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BadgeNotification;
