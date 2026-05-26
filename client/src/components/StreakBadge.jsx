import { motion } from 'framer-motion';

const StreakBadge = ({ streak, compact = false }) => {
  if (streak === 0) return null;

  if (compact) {
    return (
      <div className="flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)' }}>
        <span className="streak-flame text-base">🔥</span>
        <span className="text-orange-400 font-bold text-sm">{streak}</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      className="flex items-center gap-3 p-4 rounded-2xl"
      style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)' }}
    >
      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="text-4xl"
        style={{ filter: 'drop-shadow(0 0 8px rgba(249,115,22,0.8))' }}
      >
        🔥
      </motion.span>
      <div>
        <p className="text-orange-400 font-bold text-xl">{streak} दिन की लय!</p>
        <p className="text-white/60 text-sm">
          {streak >= 7
            ? '🏆 हफ्ते की लय! शाबाश!'
            : streak >= 3
            ? '⭐ बहुत बढ़िया! जारी रखो!'
            : '💪 शुरुआत अच्छी है!'}
        </p>
      </div>
    </motion.div>
  );
};

export default StreakBadge;
