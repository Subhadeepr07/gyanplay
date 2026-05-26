import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useSWR from 'swr';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';
import { swrFetcher } from '../utils/api';
import { SUBJECT_CONFIG, isLevelUnlocked } from '../utils/gameHelpers';
import LoadingSkeleton from '../components/LoadingSkeleton';

const STAR_COLORS = ['', '#CD7F32', '#C0C0C0', '#FFD700'];

const SubjectPage = () => {
  const { id: subjectId } = useParams();
  const [searchParams] = useSearchParams();
  const subjectName = searchParams.get('name') || 'Subject';
  const navigate = useNavigate();
  const { user } = useAuth();
  const { progressMap, isLoading: progressLoading } = useProgress(user?._id);

  const { data: levelData, isLoading: levelsLoading } = useSWR(
    subjectId ? `/subjects/${subjectId}/levels?class=${user?.classLevel || 1}` : null,
    swrFetcher,
    { revalidateOnFocus: false }
  );

  const levels = levelData?.levels || [];
  const config = SUBJECT_CONFIG[subjectName] || SUBJECT_CONFIG['Science'];
  const isLoading = levelsLoading || progressLoading;

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 100%)' }}
    >
      {/* Header */}
      <div
        className="sticky top-0 z-20 px-4 py-4 safe-top"
        style={{ background: 'rgba(15,14,23,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            id="back-btn"
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            ←
          </button>
          <div>
            <h1 className="text-white font-extrabold text-xl">{subjectName}</h1>
            <p className="text-white/50 text-xs">Class {user?.classLevel} • {levels.length} Levels</p>
          </div>
          <div className="ml-auto text-3xl">{config.icon}</div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-8">
        {/* Level Journey Map */}
        {isLoading ? (
          <div className="flex flex-col items-center gap-8 pt-4">
            <LoadingSkeleton type="level-map" count={3} />
          </div>
        ) : (
          <div className="relative">
            {/* Connecting path */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-1 -ml-0.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.1)', zIndex: 0 }}
            />

            <div className="relative space-y-6 z-10">
              {levels.map((level, index) => {
                const progress = progressMap[level._id];
                const stars = progress?.starsEarned || 0;
                const completed = progress?.isCompleted || false;
                const unlocked = isLevelUnlocked(level, progressMap);
                const isAlternate = index % 2 === 1;

                return (
                  <motion.div
                    key={level._id}
                    initial={{ opacity: 0, x: isAlternate ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-4 ${isAlternate ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Level node */}
                    <button
                      id={`level-${level.levelNumber}`}
                      onClick={() => unlocked && navigate(`/level/${level._id}?subject=${encodeURIComponent(subjectName)}`)}
                      disabled={!unlocked}
                      className={`level-node flex-shrink-0 ${completed ? 'completed' : unlocked ? 'unlocked' : 'locked'}`}
                      style={{
                        background: completed
                          ? `linear-gradient(135deg, #10b981, #059669)`
                          : unlocked
                          ? `linear-gradient(135deg, ${config.color}, ${config.color}cc)`
                          : 'rgba(255,255,255,0.1)',
                      }}
                    >
                      {completed ? (
                        <span className="text-2xl">✓</span>
                      ) : unlocked ? (
                        <span className="text-white font-extrabold text-xl">{level.levelNumber}</span>
                      ) : (
                        <span className="text-2xl">🔒</span>
                      )}
                    </button>

                    {/* Level info card */}
                    <motion.div
                      whileTap={unlocked ? { scale: 0.97 } : {}}
                      onClick={() => unlocked && navigate(`/level/${level._id}?subject=${encodeURIComponent(subjectName)}`)}
                      className="flex-1 game-card p-4 cursor-pointer"
                      style={{
                        opacity: unlocked ? 1 : 0.5,
                        borderColor: completed ? 'rgba(16,185,129,0.3)' : unlocked ? `${config.color}44` : 'rgba(255,255,255,0.07)',
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs font-bold" style={{ color: config.color }}>Level {level.levelNumber}</p>
                          <p className="text-white font-bold text-base leading-tight">{level.title}</p>
                          <p className="text-white/50 text-xs text-hindi">{level.titleHindi}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          {completed && (
                            <div className="flex gap-0.5">
                              {[1,2,3].map((s) => (
                                <span key={s} className="text-base" style={{ filter: s <= stars ? `drop-shadow(0 0 4px ${STAR_COLORS[s]})` : 'grayscale(1) brightness(0.4)' }}>⭐</span>
                              ))}
                            </div>
                          )}
                          {unlocked && !completed && (
                            <span className="text-xs text-white/40">{level.questionCount} Qs</span>
                          )}
                        </div>
                      </div>

                      {completed && (
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-emerald-400 text-xs font-bold">✓ पूरा हुआ</span>
                          {progress?.xpEarned > 0 && (
                            <span className="text-purple-400 text-xs">+{progress.xpEarned} XP</span>
                          )}
                        </div>
                      )}

                      {unlocked && !completed && (
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-yellow-400 text-xs font-bold">▶ खेलो!</span>
                          <span className="text-white/40 text-xs">+{level.xpReward} XP</span>
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}

              {levels.length === 0 && !isLoading && (
                <div className="text-center text-white/50 py-12">
                  <p className="text-4xl mb-3">😕</p>
                  <p>इस विषय में अभी कोई Level नहीं है।</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectPage;
