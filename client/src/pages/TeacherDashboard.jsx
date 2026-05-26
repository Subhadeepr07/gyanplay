import { useState, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useSWR from 'swr';
import { useAuth } from '../context/AuthContext';
import { swrFetcher } from '../utils/api';
import api from '../utils/api';
import toast from 'react-hot-toast';
import LoadingSkeleton from '../components/LoadingSkeleton';

const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8];
const AVATAR_EMOJIS = { avatar1: '🦁', avatar2: '🐯', avatar3: '🦊', avatar4: '🐺', avatar5: '🦅', avatar6: '🦋' };

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [selectedClass, setSelectedClass] = useState(user?.assignedClasses?.[0] || 1);
  const [activeTab, setActiveTab] = useState('students'); // 'students' | 'questions'
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [showAddQuestion, setShowAddQuestion] = useState(false);

  const { data: studentsData, isLoading: studentsLoading } = useSWR(
    `/teacher/class/${selectedClass}/students`,
    swrFetcher,
    { revalidateOnFocus: false }
  );

  const { data: studentProgress, isLoading: progressLoading } = useSWR(
    selectedStudentId ? `/teacher/student/${selectedStudentId}/progress` : null,
    swrFetcher
  );

  const { data: subjectData } = useSWR('/subjects', swrFetcher, { revalidateOnFocus: false });

  const students = studentsData?.students || [];
  const subjects = subjectData?.subjects || [];

  return (
    <div className="min-h-screen pb-10" style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a0533 100%)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 px-4 py-3 safe-top" style={{ background: 'rgba(13,27,42,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-2xl" style={{ background: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.3)' }}>
              👩‍🏫
            </div>
            <div>
              <p className="text-white font-bold text-sm">{user?.name}</p>
              <p className="text-white/50 text-xs">Teacher Dashboard</p>
            </div>
          </div>
          <button id="teacher-logout" onClick={() => { logout(); navigate('/'); toast.success('Logged out!'); }}
            className="px-4 py-2 rounded-xl text-sm font-bold text-white/70"
            style={{ background: 'rgba(255,255,255,0.07)' }}>
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-5 space-y-5">
        {/* Tab Bar */}
        <div className="flex rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
          {[{ id: 'students', label: '👨‍🎓 Students' }, { id: 'questions', label: '📝 Questions' }].map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 py-3 font-bold text-base transition-all"
              style={{
                background: activeTab === tab.id ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent',
                color: activeTab === tab.id ? 'white' : 'rgba(255,255,255,0.5)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Class Selector */}
        <div>
          <p className="text-white/70 text-sm font-bold mb-2">कक्षा चुनो (Class):</p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CLASSES.map((c) => (
              <button
                key={c}
                id={`class-tab-${c}`}
                onClick={() => { setSelectedClass(c); setSelectedStudentId(null); }}
                className="flex-shrink-0 w-12 h-12 rounded-xl font-bold text-lg transition-all"
                style={{
                  background: selectedClass === c ? 'linear-gradient(135deg, #d946ef, #7c3aed)' : 'rgba(255,255,255,0.07)',
                  color: 'white',
                  border: selectedClass === c ? 'none' : '2px solid rgba(255,255,255,0.1)',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* STUDENTS TAB */}
        {activeTab === 'students' && (
          <div className="space-y-3">
            <p className="text-white/60 text-sm">Class {selectedClass} — {students.length} छात्र</p>

            {studentsLoading ? (
              <LoadingSkeleton type="leaderboard" count={5} />
            ) : students.length === 0 ? (
              <div className="text-center py-10 text-white/40">
                <p className="text-4xl mb-2">😶</p>
                <p>इस कक्षा में कोई छात्र नहीं।</p>
              </div>
            ) : (
              students.map((student, i) => (
                <motion.div
                  key={student._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    id={`student-${student._id}`}
                    onClick={() => setSelectedStudentId(selectedStudentId === student._id ? null : student._id)}
                    className="w-full text-left"
                  >
                    <div className="game-card p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{AVATAR_EMOJIS[student.avatar] || '🧒'}</div>
                        <div className="flex-1">
                          <p className="text-white font-bold">{student.name}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-purple-400 text-xs font-bold">⚡ {student.xp} XP</span>
                            <span className="text-yellow-400 text-xs">⭐ {student.totalStars}</span>
                            <span className="text-orange-400 text-xs">🔥 {student.streak}</span>
                            <span className="text-indigo-400 text-xs">🏅 {student.badges?.length || 0}</span>
                          </div>
                        </div>
                        <span className="text-white/40 text-xl">{selectedStudentId === student._id ? '▲' : '▼'}</span>
                      </div>

                      {/* Expanded progress */}
                      {selectedStudentId === student._id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 pt-4"
                          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
                        >
                          {progressLoading ? (
                            <div className="text-white/50 text-sm text-center py-2">लोड हो रहा है...</div>
                          ) : studentProgress ? (
                            <div className="space-y-2">
                              <div className="grid grid-cols-2 gap-2">
                                {[
                                  { label: 'Levels Done', value: studentProgress.stats?.totalLevelsCompleted || 0, icon: '🎯' },
                                  { label: 'Total Stars', value: studentProgress.stats?.totalStarsEarned || 0, icon: '⭐' },
                                  { label: 'Time Spent', value: `${Math.round((studentProgress.stats?.totalTimeSpent || 0) / 60)}m`, icon: '⏱' },
                                  { label: 'Avg Score', value: `${studentProgress.stats?.averageScore || 0}%`, icon: '📊' },
                                ].map((stat) => (
                                  <div key={stat.label} className="rounded-xl p-2 text-center" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    <p className="text-lg">{stat.icon}</p>
                                    <p className="text-white font-bold text-base">{stat.value}</p>
                                    <p className="text-white/50 text-xs">{stat.label}</p>
                                  </div>
                                ))}
                              </div>

                              {/* Subject breakdown */}
                              {Object.entries(studentProgress.stats?.subjectBreakdown || {}).map(([subj, data]) => (
                                <div key={subj} className="flex items-center justify-between rounded-xl px-3 py-2" style={{ background: 'rgba(255,255,255,0.04)' }}>
                                  <span className="text-white/70 text-sm">{subj}</span>
                                  <span className="text-yellow-400 text-sm">⭐ {data.stars} ({data.levels} levels)</span>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </motion.div>
                      )}
                    </div>
                  </button>
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* QUESTIONS TAB */}
        {activeTab === 'questions' && (
          <QuestionManager subjects={subjects} selectedClass={selectedClass} />
        )}
      </div>
    </div>
  );
};

// ── Question Manager ──────────────────────────────────────────────────────────
const QuestionManager = ({ subjects, selectedClass }) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [selectedLevelId, setSelectedLevelId] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: 'mcq', content: '', contentHindi: '', options: [{ id: 'a', text: '', textHindi: '' }, { id: 'b', text: '', textHindi: '' }, { id: 'c', text: '', textHindi: '' }, { id: 'd', text: '', textHindi: '' }], correctAnswer: 'a', difficulty: 'easy' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: levelData } = useSWR(
    selectedSubjectId ? `/subjects/${selectedSubjectId}/levels?class=${selectedClass}` : null,
    swrFetcher
  );

  const { data: questionsData, mutate: mutateQuestions } = useSWR(
    selectedLevelId ? `/teacher/level/${selectedLevelId}/questions` : null,
    swrFetcher
  );

  const levels = levelData?.levels || [];
  const questions = questionsData?.questions || [];

  const handleSubmitQuestion = async () => {
    if (!selectedLevelId || !form.content) { toast.error('Level और सवाल भरो!'); return; }
    setIsSubmitting(true);
    try {
      const subject = subjects.find(s => s._id === selectedSubjectId);
      await api.post('/teacher/questions', {
        levelId: selectedLevelId,
        subject: subject?.name,
        classLevel: selectedClass,
        ...form,
      });
      toast.success('सवाल जोड़ा गया! ✅');
      setShowForm(false);
      mutateQuestions();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm('इस सवाल को हटाना है?')) return;
    try {
      await api.delete(`/teacher/questions/${questionId}`);
      toast.success('सवाल हटाया गया!');
      mutateQuestions();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-4">
      {/* Subject Selector */}
      <div>
        <label className="text-white/70 text-sm font-bold block mb-2">विषय चुनो:</label>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {subjects.map((s) => (
            <button
              key={s._id}
              id={`qm-subject-${s.slug}`}
              onClick={() => { setSelectedSubjectId(s._id); setSelectedLevelId(''); }}
              className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition-all"
              style={{
                background: selectedSubjectId === s._id ? s.color : 'rgba(255,255,255,0.07)',
                color: 'white',
                border: `1px solid ${selectedSubjectId === s._id ? s.color : 'rgba(255,255,255,0.1)'}`,
              }}
            >
              {s.icon} {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Level Selector */}
      {levels.length > 0 && (
        <div>
          <label className="text-white/70 text-sm font-bold block mb-2">Level चुनो:</label>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {levels.map((l) => (
              <button
                key={l._id}
                id={`qm-level-${l.levelNumber}`}
                onClick={() => setSelectedLevelId(l._id)}
                className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: selectedLevelId === l._id ? 'rgba(217,70,239,0.3)' : 'rgba(255,255,255,0.07)',
                  color: 'white',
                  border: `1px solid ${selectedLevelId === l._id ? '#d946ef' : 'rgba(255,255,255,0.1)'}`,
                }}
              >
                Level {l.levelNumber}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Questions List */}
      {selectedLevelId && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-white font-bold">{questions.length} सवाल</p>
            <button
              id="add-question-btn"
              onClick={() => setShowForm(!showForm)}
              className="btn-primary px-4 py-2 text-sm"
            >
              {showForm ? '✕ बंद करो' : '+ सवाल जोड़ो'}
            </button>
          </div>

          {/* Add Question Form */}
          {showForm && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="game-card p-4 space-y-3">
              <div>
                <label className="text-white/70 text-xs font-bold block mb-1">Type</label>
                <select
                  id="q-type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-white text-sm"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  {['mcq', 'fill-blank', 'match', 'true-false', 'drag-drop'].map((t) => (
                    <option key={t} value={t} style={{ background: '#1a0533' }}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-white/70 text-xs font-bold block mb-1">सवाल (English)</label>
                <textarea
                  id="q-content"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={2}
                  placeholder="Question..."
                  className="w-full px-3 py-2 rounded-xl text-white text-sm resize-none"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', outline: 'none' }}
                />
              </div>
              <div>
                <label className="text-white/70 text-xs font-bold block mb-1">सवाल (Hindi)</label>
                <textarea
                  id="q-content-hindi"
                  value={form.contentHindi}
                  onChange={(e) => setForm({ ...form, contentHindi: e.target.value })}
                  rows={2}
                  placeholder="हिंदी में सवाल..."
                  className="w-full px-3 py-2 rounded-xl text-white text-sm resize-none text-hindi"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', outline: 'none' }}
                />
              </div>

              {/* Options */}
              {['mcq', 'match', 'true-false'].includes(form.type) && (
                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-bold block">Options (A,B,C,D):</label>
                  {form.options.map((opt, i) => (
                    <div key={opt.id} className="flex gap-2 items-center">
                      <span className="text-white/50 w-5">{opt.id.toUpperCase()}.</span>
                      <input
                        id={`opt-${opt.id}`}
                        value={opt.text}
                        onChange={(e) => {
                          const newOpts = [...form.options];
                          newOpts[i].text = e.target.value;
                          setForm({ ...form, options: newOpts });
                        }}
                        placeholder={`Option ${opt.id.toUpperCase()}`}
                        className="flex-1 px-3 py-2 rounded-xl text-white text-sm"
                        style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', outline: 'none' }}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-white/70 text-xs font-bold block mb-1">सही उत्तर (Correct: a/b/c/d)</label>
                    <input
                      id="q-correct"
                      value={form.correctAnswer}
                      onChange={(e) => setForm({ ...form, correctAnswer: e.target.value })}
                      placeholder="a"
                      className="w-full px-3 py-2 rounded-xl text-white text-sm"
                      style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', outline: 'none' }}
                    />
                  </div>
                </div>
              )}

              <button
                id="submit-question-btn"
                onClick={handleSubmitQuestion}
                disabled={isSubmitting}
                className="btn-success w-full"
              >
                {isSubmitting ? '⏳ सेव हो रहा है...' : '✅ सवाल जोड़ो'}
              </button>
            </motion.div>
          )}

          {/* Questions List */}
          {questions.map((q, i) => (
            <div key={q._id} className="game-card p-3 flex items-start gap-3">
              <span className="text-white/40 text-sm font-bold flex-shrink-0">Q{i + 1}</span>
              <div className="flex-1">
                <p className="text-white text-sm">{q.content}</p>
                <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block" style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}>{q.type}</span>
              </div>
              <button
                id={`del-q-${q._id}`}
                onClick={() => handleDeleteQuestion(q._id)}
                className="text-red-400 hover:text-red-300 text-lg flex-shrink-0 p-1"
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
