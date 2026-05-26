import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

const FLOATING_EMOJIS = ['📚', '🔢', '🔬', '🌍', '⭐', '🏆', '🎯', '✏️'];

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isTeacher } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(isTeacher ? '/teacher' : '/dashboard', { replace: true });
    }
  }, [isAuthenticated, isTeacher, navigate]);

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col"
      style={{
        background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 50%, #0d1b2a 100%)',
      }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(217,70,239,0.15) 0%, transparent 70%)', top: '-5%', left: '-10%' }} />
        <div className="absolute w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', bottom: '-10%', right: '-15%' }} />
        <div className="absolute w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)', top: '40%', left: '60%' }} />
      </div>

      {/* Floating emojis */}
      {FLOATING_EMOJIS.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl pointer-events-none select-none"
          style={{
            left: `${10 + (i * 12) % 85}%`,
            top: `${5 + (i * 15) % 80}%`,
            opacity: 0.15,
          }}
          animate={{ y: [0, -20, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8 max-w-md mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 mt-6"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="text-7xl mb-4"
          >
            🎓
          </motion.div>
          <h1 className="text-5xl font-extrabold text-gradient mb-1">GyanPlay</h1>
          <p className="text-white/80 text-xl font-bold text-hindi">ज्ञान से खेलो, आगे बढ़ो!</p>
          <p className="text-white/50 text-sm mt-1">Learn through play • Classes 1–8</p>
        </motion.div>

        {/* Subject previews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-3 mb-8"
        >
          {[
            { icon: '🔢', name: 'गणित', sub: 'Maths', color: 'from-amber-500/20 to-orange-600/20', border: 'rgba(245,158,11,0.3)' },
            { icon: '🔬', name: 'विज्ञान', sub: 'Science', color: 'from-emerald-400/20 to-teal-600/20', border: 'rgba(16,185,129,0.3)' },
            { icon: '📖', name: 'अंग्रेज़ी', sub: 'English', color: 'from-indigo-500/20 to-purple-600/20', border: 'rgba(99,102,241,0.3)' },
            { icon: '🗺️', name: 'सामाजिक', sub: 'Social Sci.', color: 'from-pink-500/20 to-rose-600/20', border: 'rgba(236,72,153,0.3)' },
          ].map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className={`rounded-2xl p-4 text-center bg-gradient-to-br ${s.color}`}
              style={{ border: `1px solid ${s.border}` }}
            >
              <div className="text-3xl mb-1">{s.icon}</div>
              <p className="text-white font-bold text-sm text-hindi">{s.name}</p>
              <p className="text-white/60 text-xs">{s.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-around mb-8"
        >
          {[
            { icon: '⭐', text: 'Stars कमाओ' },
            { icon: '🏆', text: 'Badges पाओ' },
            { icon: '🔥', text: 'Streak रखो' },
          ].map((f) => (
            <div key={f.text} className="text-center">
              <div className="text-2xl mb-1">{f.icon}</div>
              <p className="text-white/70 text-xs font-bold text-hindi">{f.text}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3 mt-auto"
        >
          <button
            id="student-login-btn"
            onClick={() => navigate('/login/student')}
            className="btn-primary w-full text-xl py-5"
          >
            🧒 छात्र Login / Register
          </button>
          <button
            id="teacher-login-btn"
            onClick={() => navigate('/login/teacher')}
            className="btn-secondary w-full"
          >
            👩‍🏫 Teacher Login
          </button>

          <p className="text-center text-white/30 text-xs mt-4">
            Class 1–8 • Hindi + English • Offline Ready
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
