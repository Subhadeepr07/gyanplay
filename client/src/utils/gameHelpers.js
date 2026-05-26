// ─── Star Calculation ─────────────────────────────────────────────────────────
export const calculateStars = (correctAnswers, totalQuestions) => {
  if (totalQuestions === 0) return 0;
  const percentage = (correctAnswers / totalQuestions) * 100;
  if (percentage >= 90) return 3;
  if (percentage >= 60) return 2;
  if (percentage >= 30) return 1;
  return 0;
};

// ─── XP Award ─────────────────────────────────────────────────────────────────
export const calculateXP = (stars, baseXP = 50, timeBonus = 0) => {
  const starMultiplier = [0, 0.5, 0.8, 1.0];
  const base = Math.round(baseXP * (starMultiplier[stars] || 0));
  const bonus = Math.round(timeBonus);
  return base + bonus;
};

// ─── Time Bonus ───────────────────────────────────────────────────────────────
export const calculateTimeBonus = (timeSpentSeconds, maxTimeSeconds = 120) => {
  if (timeSpentSeconds <= 0) return 0;
  const ratio = timeSpentSeconds / maxTimeSeconds;
  if (ratio < 0.3) return 20; // Under 30% of max time = bonus
  if (ratio < 0.5) return 10;
  return 0;
};

// ─── Level Unlock Check ───────────────────────────────────────────────────────
export const isLevelUnlocked = (level, progressMap) => {
  if (level.levelNumber === 1) return true;
  const condition = level.unlockCondition;
  if (!condition?.previousLevelId) return level.levelNumber === 1;

  const prevProgress = progressMap[condition.previousLevelId];
  if (!prevProgress) return false;
  return prevProgress.starsEarned >= (condition.minStarsRequired || 1);
};

// ─── Hindi Encouragement Messages ────────────────────────────────────────────
const encouragements = {
  3: [
    { emoji: '🌟', text: 'शाबाश! तुम बहुत होशियार हो!', en: 'Amazing! You are super smart!' },
    { emoji: '🏆', text: 'वाह! परफेक्ट स्कोर!', en: 'Wow! Perfect score!' },
    { emoji: '🎉', text: 'बहुत बढ़िया! तुमने कमाल कर दिया!', en: 'Excellent! You did it!' },
  ],
  2: [
    { emoji: '⭐', text: 'अच्छा किया! अगली बार और बेहतर होगा!', en: 'Good job! You can do even better!' },
    { emoji: '👏', text: 'बहुत अच्छा! थोड़ा और पढ़ो!', en: 'Great work! Study a bit more!' },
    { emoji: '🌈', text: 'शाबाश! तुम सुधर रहे हो!', en: 'Well done! You are improving!' },
  ],
  1: [
    { emoji: '💪', text: 'हिम्मत रखो! फिर से कोशिश करो!', en: 'Keep going! Try again!' },
    { emoji: '📚', text: 'अभ्यास से ही सफलता मिलती है!', en: 'Practice makes perfect!' },
    { emoji: '🌱', text: 'तुम बढ़ रहे हो! जारी रखो!', en: 'You are growing! Keep going!' },
  ],
  0: [
    { emoji: '🤗', text: 'चिंता मत करो! दोबारा कोशिश करो!', en: "Don't worry! Try again!" },
    { emoji: '💡', text: 'पढ़ो और फिर खेलो!', en: 'Study and try again!' },
  ],
};

export const getEncouragement = (stars) => {
  const msgs = encouragements[stars] || encouragements[0];
  return msgs[Math.floor(Math.random() * msgs.length)];
};

// ─── Badge Display Names ──────────────────────────────────────────────────────
export const BADGE_INFO = {
  first_star: { name: 'First Star', nameHindi: 'पहला तारा', emoji: '⭐', desc: 'Earned your first star!' },
  ten_correct: { name: '10 Correct', nameHindi: '10 सही', emoji: '✅', desc: 'Answered 10 questions correctly' },
  week_streak: { name: 'Week Streak', nameHindi: 'सप्ताह की लय', emoji: '🔥', desc: 'Active 7 days in a row!' },
  first_level: { name: 'Level Master', nameHindi: 'स्तर विशेषज्ञ', emoji: '🎯', desc: 'Completed first level!' },
  perfect_score: { name: 'Perfect!', nameHindi: 'परफेक्ट!', emoji: '💯', desc: 'Got 3 stars on a level!' },
  subject_master_science: { name: 'Science Star', nameHindi: 'विज्ञान स्टार', emoji: '🔬', desc: 'Science expert!' },
  subject_master_maths: { name: 'Maths Wizard', nameHindi: 'गणित जादूगर', emoji: '🔢', desc: 'Maths master!' },
  subject_master_english: { name: 'English Ace', nameHindi: 'अंग्रेज़ी एक्सपर्ट', emoji: '📖', desc: 'English expert!' },
  subject_master_social: { name: 'Explorer', nameHindi: 'खोजकर्ता', emoji: '🗺️', desc: 'Social Science expert!' },
  speed_demon: { name: 'Speed Demon', nameHindi: 'तेज़ खिलाड़ी', emoji: '⚡', desc: 'Completed level super fast!' },
};

// ─── Subject Config ───────────────────────────────────────────────────────────
export const SUBJECT_CONFIG = {
  Maths: {
    gradient: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50',
    icon: '🔢',
    color: '#f59e0b',
    gameTypes: ['drag-drop', 'fill-blank'],
  },
  Science: {
    gradient: 'from-emerald-400 to-teal-600',
    bgLight: 'bg-emerald-50',
    icon: '🔬',
    color: '#10b981',
    gameTypes: ['mcq'],
  },
  English: {
    gradient: 'from-indigo-500 to-purple-600',
    bgLight: 'bg-indigo-50',
    icon: '📖',
    color: '#6366f1',
    gameTypes: ['match', 'fill-blank'],
  },
  'Social Science': {
    gradient: 'from-pink-500 to-rose-600',
    bgLight: 'bg-pink-50',
    icon: '🗺️',
    color: '#ec4899',
    gameTypes: ['true-false', 'map-tap'],
  },
};

// ─── Format time ──────────────────────────────────────────────────────────────
export const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

// ─── XP to Level ──────────────────────────────────────────────────────────────
export const xpToPlayerLevel = (xp) => {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
};

export const xpForNextLevel = (currentPlayerLevel) => {
  return Math.pow(currentPlayerLevel, 2) * 100;
};
