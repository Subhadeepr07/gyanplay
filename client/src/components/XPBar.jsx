import { motion } from 'framer-motion';
import { xpToPlayerLevel, xpForNextLevel } from '../utils/gameHelpers';

const XPBar = ({ xp, compact = false }) => {
  const playerLevel = xpToPlayerLevel(xp);
  const nextLevelXP = xpForNextLevel(playerLevel);
  const prevLevelXP = xpForNextLevel(playerLevel - 1);
  const progress = Math.min(100, Math.round(((xp - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100));

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-purple-300 font-bold whitespace-nowrap">⚡ {xp} XP</span>
        <div className="xp-bar flex-1 h-2">
          <motion.div
            className="xp-bar-fill h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <span className="text-xs text-white/50 whitespace-nowrap">Lv.{playerLevel}</span>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚡</span>
          <div>
            <p className="text-white font-bold text-lg">{xp.toLocaleString('hi-IN')} XP</p>
            <p className="text-white/50 text-xs">Level {playerLevel} खिलाड़ी</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-white/60 text-xs">अगला Level</p>
          <p className="text-purple-300 font-bold text-sm">{nextLevelXP.toLocaleString('hi-IN')} XP</p>
        </div>
      </div>

      <div className="xp-bar">
        <motion.div
          className="xp-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        />
      </div>

      <div className="flex justify-between mt-1">
        <span className="text-white/40 text-xs">Lv.{playerLevel}</span>
        <span className="text-white/40 text-xs">{progress}%</span>
        <span className="text-white/40 text-xs">Lv.{playerLevel + 1}</span>
      </div>
    </div>
  );
};

export default XPBar;
