import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLeaderboard } from '../hooks/useLeaderboard';
import LoadingSkeleton from '../components/LoadingSkeleton';

const RANK_STYLES = {
  1: { bg: 'rgba(255,215,0,0.15)', border: 'rgba(255,215,0,0.4)', icon: '🥇' },
  2: { bg: 'rgba(192,192,192,0.15)', border: 'rgba(192,192,192,0.4)', icon: '🥈' },
  3: { bg: 'rgba(205,127,50,0.15)', border: 'rgba(205,127,50,0.4)', icon: '🥉' },
};

const AVATAR_EMOJIS = { avatar1: '🦁', avatar2: '🐯', avatar3: '🦊', avatar4: '🐺', avatar5: '🦅', avatar6: '🦋' };

const LeaderboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const { leaderboard, pagination, isLoading } = useLeaderboard(user?.classLevel, page);

  return (
    <div className="min-h-screen pb-8" style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 100%)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 px-4 py-4 safe-top" style={{ background: 'rgba(15,14,23,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button id="back-btn" onClick={() => navigate('/dashboard')} className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.07)' }}>←</button>
          <div>
            <h1 className="text-white font-extrabold text-xl">🏆 Leaderboard</h1>
            <p className="text-white/50 text-xs">Class {user?.classLevel} के Top छात्र</p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-5 space-y-3">
        {isLoading ? (
          <LoadingSkeleton type="leaderboard" count={10} />
        ) : (
          <>
            {/* Top 3 Podium */}
            {leaderboard.length >= 3 && (
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-end justify-center gap-3 mb-6 pt-2">
                {/* 2nd */}
                <div className="flex flex-col items-center gap-2">
                  <div className="text-3xl">{AVATAR_EMOJIS[leaderboard[1]?.avatar] || '🐯'}</div>
                  <div className="text-center">
                    <p className="text-white/80 text-xs font-bold">{leaderboard[1]?.name?.split(' ')[0]}</p>
                    <p className="text-white/50 text-xs">{leaderboard[1]?.xp} XP</p>
                  </div>
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(192,192,192,0.15)', border: '2px solid rgba(192,192,192,0.4)' }}>
                    🥈
                  </div>
                </div>

                {/* 1st */}
                <div className="flex flex-col items-center gap-2 -mt-4">
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <span className="text-2xl">👑</span>
                  </motion.div>
                  <div className="text-4xl">{AVATAR_EMOJIS[leaderboard[0]?.avatar] || '🦁'}</div>
                  <div className="text-center">
                    <p className="text-white font-bold text-sm">{leaderboard[0]?.name?.split(' ')[0]}</p>
                    <p className="text-yellow-400 text-xs font-bold">{leaderboard[0]?.xp} XP</p>
                  </div>
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl" style={{ background: 'rgba(255,215,0,0.15)', border: '2px solid rgba(255,215,0,0.5)', boxShadow: '0 0 20px rgba(255,215,0,0.3)' }}>
                    🥇
                  </div>
                </div>

                {/* 3rd */}
                <div className="flex flex-col items-center gap-2">
                  <div className="text-3xl">{AVATAR_EMOJIS[leaderboard[2]?.avatar] || '🦊'}</div>
                  <div className="text-center">
                    <p className="text-white/80 text-xs font-bold">{leaderboard[2]?.name?.split(' ')[0]}</p>
                    <p className="text-white/50 text-xs">{leaderboard[2]?.xp} XP</p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(205,127,50,0.15)', border: '2px solid rgba(205,127,50,0.4)' }}>
                    🥉
                  </div>
                </div>
              </motion.div>
            )}

            {/* Full List */}
            {leaderboard.map((student, index) => {
              const isMe = student._id === user?._id;
              const rankStyle = RANK_STYLES[student.rank] || {};

              return (
                <motion.div
                  key={student._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="flex items-center gap-3 p-3 rounded-2xl transition-all"
                  style={{
                    background: isMe ? 'rgba(217,70,239,0.15)' : rankStyle.bg || 'rgba(255,255,255,0.05)',
                    border: `1px solid ${isMe ? 'rgba(217,70,239,0.4)' : rankStyle.border || 'rgba(255,255,255,0.08)'}`,
                    boxShadow: isMe ? '0 0 15px rgba(217,70,239,0.15)' : 'none',
                  }}
                >
                  {/* Rank */}
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-extrabold flex-shrink-0"
                    style={{ background: rankStyle.bg || 'rgba(255,255,255,0.07)', color: student.rank <= 3 ? '#FFD700' : 'rgba(255,255,255,0.6)', fontSize: student.rank <= 3 ? '1.25rem' : '1rem' }}>
                    {rankStyle.icon || student.rank}
                  </div>

                  {/* Avatar */}
                  <div className="text-2xl flex-shrink-0">{AVATAR_EMOJIS[student.avatar] || '🧒'}</div>

                  {/* Name & stats */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm truncate">
                      {student.name} {isMe && <span className="text-purple-400 text-xs">(तुम)</span>}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400 text-xs">⭐ {student.totalStars}</span>
                      <span className="text-orange-400 text-xs">🔥 {student.streak}</span>
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-purple-300 font-extrabold text-base">{student.xp}</p>
                    <p className="text-white/40 text-xs">XP</p>
                  </div>
                </motion.div>
              );
            })}

            {leaderboard.length === 0 && (
              <div className="text-center py-12">
                <p className="text-4xl mb-3">😶</p>
                <p className="text-white/50">अभी कोई छात्र नहीं।</p>
              </div>
            )}

            {/* Pagination */}
            {pagination && (pagination.currentPage < pagination.totalPages || page > 1) && (
              <div className="flex gap-3 pt-3">
                {page > 1 && (
                  <button onClick={() => setPage((p) => p - 1)} className="btn-secondary flex-1">← पिछला</button>
                )}
                {pagination.hasMore && (
                  <button onClick={() => setPage((p) => p + 1)} className="btn-secondary flex-1">अगला →</button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LeaderboardPage;
