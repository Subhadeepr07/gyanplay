import { motion } from 'framer-motion';

// ── True / False Game ─────────────────────────────────────────────────────────
const TrueFalse = ({ question, onAnswer, answered, selectedAnswer }) => {
  const options = question.options?.length > 0
    ? question.options
    : [
        { id: 'true', text: 'True', textHindi: 'सच' },
        { id: 'false', text: 'False', textHindi: 'झूठ' },
      ];

  return (
    <div className="space-y-5">
      <div className="glass rounded-3xl p-6 text-center">
        {question.imageUrl && (
          <img
            src={question.imageUrl}
            alt="question"
            className="w-40 h-32 object-cover rounded-2xl mx-auto mb-4"
            loading="lazy"
          />
        )}
        <p className="text-white font-bold text-xl leading-relaxed">{question.content}</p>
        {question.contentHindi && (
          <p className="text-white/60 text-hindi text-sm mt-2 leading-relaxed">{question.contentHindi}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt) => {
          const isTrue = opt.id === 'true';
          const isSelected = selectedAnswer === opt.id;
          const isCorrect = answered && opt.id === question.correctAnswer;
          const isWrong = answered && isSelected && !isCorrect;

          return (
            <motion.button
              key={opt.id}
              id={`tf-option-${opt.id}`}
              whileTap={!answered ? { scale: 0.95 } : {}}
              onClick={() => !answered && onAnswer(opt.id)}
              disabled={answered}
              className="p-6 rounded-3xl text-center font-bold text-2xl transition-all duration-200 flex flex-col items-center justify-center gap-2"
              style={{
                background: isCorrect
                  ? 'rgba(16,185,129,0.25)'
                  : isWrong
                  ? 'rgba(239,68,68,0.25)'
                  : isSelected
                  ? (isTrue ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)')
                  : isTrue
                  ? 'rgba(16,185,129,0.1)'
                  : 'rgba(239,68,68,0.1)',
                border: `3px solid ${
                  isCorrect ? '#10b981' : isWrong ? '#ef4444' : isTrue ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'
                }`,
                minHeight: '120px',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: isTrue ? 0 : 0.1 }}
            >
              <span style={{ fontSize: '2.5rem' }}>{isTrue ? '✅' : '❌'}</span>
              <span className="text-white text-2xl">{opt.text}</span>
              <span className="text-white/70 text-hindi text-base">{opt.textHindi}</span>
              {isCorrect && <span className="text-green-400 text-sm font-bold">सही!</span>}
              {isWrong && <span className="text-red-400 text-sm font-bold">गलत!</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

// ── MCQ with Image (reuse for Social Science) ─────────────────────────────────
const SocialMCQ = ({ question, onAnswer, answered, selectedAnswer }) => {
  return (
    <div className="space-y-5">
      <div className="glass rounded-3xl p-5 text-center">
        {question.imageUrl && (
          <img
            src={question.imageUrl}
            alt="question"
            className="w-48 h-36 object-cover rounded-2xl mx-auto mb-4"
            loading="lazy"
          />
        )}
        <p className="text-white font-bold text-xl">{question.content}</p>
        {question.contentHindi && (
          <p className="text-white/60 text-hindi text-sm mt-2">{question.contentHindi}</p>
        )}
      </div>

      <div className="space-y-3">
        {(question.options || []).map((opt, i) => {
          const isSelected = selectedAnswer === opt.id;
          const isCorrect = answered && opt.id === question.correctAnswer;
          const isWrong = answered && isSelected && !isCorrect;

          return (
            <motion.button
              key={opt.id}
              id={`social-option-${opt.id}`}
              whileTap={!answered ? { scale: 0.98 } : {}}
              onClick={() => !answered && onAnswer(opt.id)}
              disabled={answered}
              className="w-full flex items-center gap-4 p-4 rounded-2xl text-left font-semibold text-lg"
              style={{
                background: isCorrect
                  ? 'rgba(16,185,129,0.2)'
                  : isWrong
                  ? 'rgba(239,68,68,0.2)'
                  : isSelected
                  ? 'rgba(236,72,153,0.2)'
                  : 'rgba(255,255,255,0.07)',
                border: `2px solid ${
                  isCorrect ? '#10b981' : isWrong ? '#ef4444' : isSelected ? '#ec4899' : 'rgba(255,255,255,0.12)'
                }`,
                transition: 'all 0.2s',
              }}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0"
                style={{ background: 'rgba(236,72,153,0.2)', color: '#ec4899' }}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <div className="flex-1">
                <span className="text-white">{opt.text}</span>
                {opt.textHindi && (
                  <span className="block text-white/60 text-xs text-hindi">{opt.textHindi}</span>
                )}
              </div>
              {isCorrect && <span className="text-xl">✅</span>}
              {isWrong && <span className="text-xl">❌</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

// ── Main Social Science Component ─────────────────────────────────────────────
const SocialScienceQuiz = ({ question, onAnswer, answered, selectedAnswer }) => {
  if (question.type === 'true-false') {
    return <TrueFalse question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
  }
  return <SocialMCQ question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
};

export default SocialScienceQuiz;
