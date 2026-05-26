import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const AVATARS = ['🦁', '🐯', '🦊', '🐺', '🦅', '🦋'];
const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8];

const StudentLogin = () => {
  const navigate = useNavigate();
  const { studentLogin, studentRegister } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [classLevel, setClassLevel] = useState('');
  const [avatar, setAvatar] = useState('avatar1');
  const [isLoading, setIsLoading] = useState(false);

  const handlePinPress = useCallback((digit) => {
    if (pin.length < 4) setPin((p) => p + digit);
  }, [pin]);

  const handlePinDelete = useCallback(() => {
    setPin((p) => p.slice(0, -1));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!name.trim()) { toast.error('अपना नाम लिखो! 📝'); return; }
    if (!classLevel) { toast.error('अपनी class चुनो!'); return; }
    if (pin.length !== 4) { toast.error('4 अंकों का PIN दर्ज करो!'); return; }

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await studentLogin(name, pin, parseInt(classLevel));
        toast.success('स्वागत है! 🎉');
      } else {
        const avatarId = `avatar${AVATARS.indexOf(avatar) + 1}`;
        await studentRegister(name, pin, parseInt(classLevel), avatarId);
        toast.success('खाता बन गया! 🌟');
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.message || 'कुछ गलत हुआ। फिर से कोशिश करो!');
    } finally {
      setIsLoading(false);
    }
  }, [name, pin, classLevel, mode, avatar, studentLogin, studentRegister, navigate]);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'linear-gradient(135deg, #0f0e17 0%, #1a0533 100%)' }}
    >
      <div className="flex-1 flex flex-col max-w-sm mx-auto w-full px-5 py-6 safe-top">
        {/* Back */}
        <button
          id="back-btn"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/60 mb-6 hover:text-white transition-colors"
        >
          ← वापस जाओ
        </button>

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
          <div className="text-5xl mb-2">🧒</div>
          <h1 className="text-3xl font-extrabold text-white">
            {mode === 'login' ? 'Login करो' : 'Register करो'}
          </h1>
          <p className="text-white/60 text-sm text-hindi mt-1">
            {mode === 'login' ? 'अपना नाम और PIN डालो' : 'नया खाता बनाओ'}
          </p>
        </motion.div>

        {/* Mode Toggle */}
        <div className="flex rounded-2xl overflow-hidden mb-6" style={{ background: 'rgba(255,255,255,0.07)' }}>
          {['login', 'register'].map((m) => (
            <button
              key={m}
              id={`mode-${m}`}
              onClick={() => { setMode(m); setPin(''); }}
              className="flex-1 py-3 font-bold text-base transition-all duration-200"
              style={{
                background: mode === m ? 'linear-gradient(135deg, #d946ef, #7c3aed)' : 'transparent',
                color: mode === m ? 'white' : 'rgba(255,255,255,0.5)',
              }}
            >
              {m === 'login' ? '🔑 Login' : '✨ Register'}
            </button>
          ))}
        </div>

        <div className="space-y-4 flex-1">
          {/* Avatar (register only) */}
          {mode === 'register' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <label className="text-white/70 text-sm font-bold block mb-2">अपना Avatar चुनो</label>
              <div className="flex gap-3 justify-center">
                {AVATARS.map((av, i) => (
                  <button
                    key={av}
                    id={`avatar-${i}`}
                    onClick={() => setAvatar(av)}
                    className="text-3xl w-12 h-12 rounded-2xl flex items-center justify-center transition-all"
                    style={{
                      background: avatar === av ? 'rgba(217,70,239,0.3)' : 'rgba(255,255,255,0.07)',
                      border: `2px solid ${avatar === av ? '#d946ef' : 'transparent'}`,
                      transform: avatar === av ? 'scale(1.15)' : 'scale(1)',
                    }}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Name Input */}
          <div>
            <label className="text-white/70 text-sm font-bold block mb-2">तुम्हारा नाम</label>
            <input
              id="student-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="अपना नाम लिखो..."
              className="w-full px-4 py-4 rounded-2xl text-white text-lg font-bold"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '2px solid rgba(255,255,255,0.15)',
                outline: 'none',
              }}
              autoCapitalize="words"
            />
          </div>

          {/* Class Select */}
          <div>
            <label className="text-white/70 text-sm font-bold block mb-2">कक्षा (Class)</label>
            <div className="grid grid-cols-4 gap-2">
              {CLASSES.map((c) => (
                <button
                  key={c}
                  id={`class-${c}`}
                  onClick={() => setClassLevel(String(c))}
                  className="py-3 rounded-xl font-bold text-lg transition-all"
                  style={{
                    background: classLevel === String(c) ? 'linear-gradient(135deg, #d946ef, #7c3aed)' : 'rgba(255,255,255,0.08)',
                    color: 'white',
                    border: classLevel === String(c) ? 'none' : '2px solid rgba(255,255,255,0.12)',
                    transform: classLevel === String(c) ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* PIN Display */}
          <div>
            <label className="text-white/70 text-sm font-bold block mb-2">
              4 अंकों का PIN {mode === 'register' && '(अपना PIN बनाओ)'}
            </label>
            <div className="flex gap-3 justify-center mb-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl font-bold"
                  style={{
                    background: pin.length > i ? 'rgba(217,70,239,0.3)' : 'rgba(255,255,255,0.08)',
                    border: `3px solid ${pin.length > i ? '#d946ef' : 'rgba(255,255,255,0.15)'}`,
                    color: 'white',
                  }}
                >
                  {pin.length > i ? '●' : ''}
                </div>
              ))}
            </div>

            {/* Numpad */}
            <div className="grid grid-cols-3 gap-3">
              {[1,2,3,4,5,6,7,8,9].map((d) => (
                <button
                  key={d}
                  id={`pin-${d}`}
                  onClick={() => handlePinPress(String(d))}
                  disabled={pin.length >= 4}
                  className="pin-button mx-auto"
                >
                  {d}
                </button>
              ))}
              <div />
              <button id="pin-0" onClick={() => handlePinPress('0')} disabled={pin.length >= 4} className="pin-button mx-auto">0</button>
              <button id="pin-delete" onClick={handlePinDelete} className="pin-button mx-auto text-red-400">⌫</button>
            </div>
          </div>
        </div>

        {/* Submit */}
        <motion.button
          id="login-submit-btn"
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={isLoading || pin.length !== 4 || !name.trim() || !classLevel}
          className="btn-primary w-full text-xl mt-6 mb-safe"
          style={{ opacity: (isLoading || pin.length !== 4 || !name.trim() || !classLevel) ? 0.5 : 1 }}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⏳</span> लोड हो रहा है...
            </span>
          ) : mode === 'login' ? '🚀 चलो सीखें!' : '✨ खाता बनाओ'}
        </motion.button>
      </div>
    </div>
  );
};

export default StudentLogin;
