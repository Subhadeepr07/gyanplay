import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const TeacherLogin = () => {
  const navigate = useNavigate();
  const { teacherLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Email और password दोनों भरो!'); return; }
    setIsLoading(true);
    try {
      await teacherLogin(email, password);
      toast.success('Teacher Dashboard में आपका स्वागत है! 👩‍🏫');
      navigate('/teacher', { replace: true });
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-5 py-8"
      style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #0d1b2a 100%)' }}
    >
      <div className="w-full max-w-sm">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-white/60 mb-6 hover:text-white transition-colors">
          ← वापस जाओ
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="game-card p-8"
        >
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">👩‍🏫</div>
            <h1 className="text-3xl font-extrabold text-white">Teacher Login</h1>
            <p className="text-white/50 text-sm text-hindi mt-1">शिक्षक पोर्टल</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white/70 text-sm font-bold block mb-2">Email</label>
              <input
                id="teacher-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@school.in"
                className="w-full px-4 py-4 rounded-2xl text-white text-base"
                style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)', outline: 'none' }}
                autoComplete="email"
              />
            </div>

            <div>
              <label className="text-white/70 text-sm font-bold block mb-2">Password</label>
              <div className="relative">
                <input
                  id="teacher-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-4 rounded-2xl text-white text-base pr-12"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)', outline: 'none' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="rounded-2xl p-3 text-sm" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
              <p className="text-indigo-300 font-bold text-xs mb-1">🔑 Demo Credentials:</p>
              <p className="text-white/60 text-xs">Email: teacher@gyanplay.in</p>
              <p className="text-white/60 text-xs">Password: teacher123</p>
            </div>

            <motion.button
              id="teacher-login-submit"
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={isLoading}
              className="btn-primary w-full text-xl mt-2"
              style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
            >
              {isLoading ? '⏳ लोड हो रहा है...' : '🏫 Login करें'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default TeacherLogin;
