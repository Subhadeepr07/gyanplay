import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useSWR from 'swr';
import { useAuth } from '../context/AuthContext';
import { swrFetcher } from '../utils/api';
import { SUBJECT_CONFIG, BADGE_INFO } from '../utils/gameHelpers';
import XPBar from '../components/XPBar';
import StreakBadge from '../components/StreakBadge';
import LoadingSkeleton from '../components/LoadingSkeleton';
import toast from 'react-hot-toast';

const AVATAR_EMOJIS = { avatar1: '🦁', avatar2: '🐯', avatar3: '🦊', avatar4: '🐺', avatar5: '🦅', avatar6: '🦋' };

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const { data: subjectData, isLoading: subjectsLoading } = useSWR('/subjects', swrFetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
  });

  const subjects = subjectData?.subjects || [];

  const handleSubjectClick = (subject) => {
    navigate(`/subject/${subject._id}?name=${encodeURIComponent(subject.name)}`);
  };

  return (
    <div
      className="min-h-screen pb-20"
      style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 100%)' }}
    >
      {/* Header */}
      <div className="sticky top-0 z-30 safe-top" style={{ background: 'rgba(15,14,23,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-2xl"
              style={{ background: 'rgba(217,70,239,0.2)', border: '2px solid rgba(217,70,239,0.4)' }}
            >
              {AVATAR_EMOJIS[user?.avatar] || '🧒'}
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">{user?.name}</p>
              <p className="text-white/50 text-xs">Class {user?.classLevel}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user?.streak > 0 && <StreakBadge streak={user.streak} compact />}
            <button
              id="leaderboard-btn"
              onClick={() => navigate('/leaderboard')}
              className="p-2 rounded-xl text-xl"
              style={{ background: 'rgba(255,215,0,0.1)' }}
              title="Leaderboard"
            >
              🏆
            </button>
            <button
              id="logout-btn"
              onClick={() => { logout(); navigate('/'); toast.success('फिर मिलेंगे! 👋'); }}
              className="p-2 rounded-xl text-xl"
              style={{ background: 'rgba(255,255,255,0.07)' }}
              title="Logout"
            >
              🚪
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-5 space-y-6">
        {/* Welcome + XP */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-white text-2xl font-extrabold mb-1">
            नमस्ते, {user?.name?.split(' ')[0]}! 👋
          </h2>
          <p className="text-white/50 text-sm text-hindi mb-4">आज क्या सीखोगे?</p>
          <XPBar xp={user?.xp || 0} />
        </motion.div>

        {/* Streak */}
        {user?.streak > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <StreakBadge streak={user.streak} />
          </motion.div>
        )}

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-3"
        >
          {[
            { icon: '⭐', value: user?.totalStars || 0, label: 'Stars', labelHi: 'तारे' },
            { icon: '✅', value: user?.totalQuestionsCorrect || 0, label: 'Correct', labelHi: 'सही' },
            { icon: '🏅', value: user?.badges?.length || 0, label: 'Badges', labelHi: 'बैज' },
          ].map((stat) => (
            <div key={stat.label} className="game-card p-3 text-center">
              <p className="text-2xl mb-1">{stat.icon}</p>
              <p className="text-white font-extrabold text-xl">{stat.value}</p>
              <p className="text-white/50 text-xs text-hindi">{stat.labelHi}</p>
            </div>
          ))}
        </motion.div>

        {/* Badges */}
        {user?.badges?.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <h3 className="text-white font-bold text-lg mb-3">🏅 मेरे Badges</h3>
            <div className="flex gap-2 flex-wrap">
              {user.badges.map((b) => {
                const info = BADGE_INFO[b];
                return info ? (
                  <div key={b} className="badge">
                    <span>{info.emoji}</span>
                    <span className="text-hindi">{info.nameHindi}</span>
                  </div>
                ) : null;
              })}
            </div>
          </motion.div>
        )}

        {/* Subject Cards */}
        <div>
          <h3 className="text-white font-bold text-xl mb-4">📚 विषय चुनो</h3>

          {subjectsLoading ? (
            <LoadingSkeleton type="subject-cards" count={4} />
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {subjects.map((subject, i) => {
                const config = SUBJECT_CONFIG[subject.name] || SUBJECT_CONFIG['Science'];
                return (
                  <motion.button
                    key={subject._id}
                    id={`subject-${subject.slug}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSubjectClick(subject)}
                    className="subject-card text-left h-44 flex flex-col justify-between"
                    style={{
                      background: `linear-gradient(135deg, ${config.color}22, ${config.color}11)`,
                      borderColor: `${config.color}44`,
                    }}
                  >
                    <div>
                      <span className="text-4xl block mb-2">{subject.icon}</span>
                      <p className="text-white font-extrabold text-lg leading-tight">{subject.nameHindi}</p>
                      <p className="text-white/60 text-sm">{subject.name}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-xs">{subject.totalLevels} Levels</span>
                      <span className="text-2xl">→</span>
                    </div>

                    {/* Decorative glow */}
                    <div
                      className="absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-20"
                      style={{ background: `radial-gradient(circle, ${config.color}, transparent)` }}
                    />
                  </motion.button>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex gap-3"
        >
          <button
            id="leaderboard-quick-btn"
            onClick={() => navigate('/leaderboard')}
            className="flex-1 py-4 rounded-2xl font-bold text-white text-center"
            style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)' }}
          >
            🏆 Leaderboard
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentDashboard;
