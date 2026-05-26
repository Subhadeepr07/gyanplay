import { motion } from 'framer-motion';

const OPTION_COLORS = [
  { bg: 'rgba(99,102,241,0.2)', border: '#6366f1', hover: 'rgba(99,102,241,0.35)' },
  { bg: 'rgba(236,72,153,0.2)', border: '#ec4899', hover: 'rgba(236,72,153,0.35)' },
  { bg: 'rgba(245,158,11,0.2)', border: '#f59e0b', hover: 'rgba(245,158,11,0.35)' },
  { bg: 'rgba(16,185,129,0.2)', border: '#10b981', hover: 'rgba(16,185,129,0.35)' },
];

const OPTION_LABELS = ['अ', 'ब', 'स', 'द'];

const ScienceQuiz = ({ question, onAnswer, answered, selectedAnswer }) => {
  return (
    <div className="space-y-5">
      {/* Question Card */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-5 text-center"
      >
        {question.imageUrl && (
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={question.imageUrl}
            alt="question visual"
            className="w-32 h-32 object-cover rounded-2xl mx-auto mb-4"
            loading="lazy"
          />
        )}
        <p className="text-white font-bold text-xl leading-relaxed">{question.content}</p>
        {question.contentHindi && (
          <p className="text-white/60 text-hindi text-sm mt-2 leading-relaxed">{question.contentHindi}</p>
        )}
      </motion.div>

      {/* Answer Options */}
      <div className="space-y-3">
        {(question.options || []).map((opt, index) => {
          const color = OPTION_COLORS[index % OPTION_COLORS.length];
          const isSelected = selectedAnswer === opt.id;
          const isCorrect = answered && opt.id === question.correctAnswer;
          const isWrong = answered && isSelected && !isCorrect;

          return (
            <motion.button
              key={opt.id}
              id={`science-option-${opt.id}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              whileTap={!answered ? { scale: 0.97 } : {}}
              onClick={() => !answered && onAnswer(opt.id)}
              disabled={answered}
              className="w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 text-left"
              style={{
                background: isCorrect
                  ? 'rgba(16,185,129,0.2)'
                  : isWrong
                  ? 'rgba(239,68,68,0.2)'
                  : isSelected
                  ? color.hover
                  : color.bg,
                border: `2px solid ${
                  isCorrect ? '#10b981' : isWrong ? '#ef4444' : isSelected ? color.border : color.border + '66'
                }`,
                boxShadow: isCorrect
                  ? '0 0 20px rgba(16,185,129,0.3)'
                  : isWrong
                  ? '0 0 20px rgba(239,68,68,0.2)'
                  : 'none',
              }}
            >
              {/* Label bubble */}
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-base flex-shrink-0"
                style={{ background: color.border + '33', color: color.border }}
              >
                {isCorrect ? '✓' : isWrong ? '✗' : OPTION_LABELS[index]}
              </span>

              {/* Option content */}
              <div className="flex-1">
                {opt.imageUrl && (
                  <img src={opt.imageUrl} alt={opt.text} className="w-12 h-12 object-cover rounded-lg mb-2" />
                )}
                <span className="text-white font-semibold text-lg">{opt.text}</span>
                {opt.textHindi && (
                  <span className="block text-white/60 text-xs text-hindi">{opt.textHindi}</span>
                )}
              </div>

              {/* Result icon */}
              {answered && isCorrect && <span className="text-2xl flex-shrink-0">✅</span>}
              {answered && isWrong && <span className="text-2xl flex-shrink-0">❌</span>}
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      {answered && question.explanation && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="rounded-2xl p-4"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
        >
          <p className="text-emerald-300 font-bold text-sm mb-1">💡 {question.explanation}</p>
          {question.explanationHindi && (
            <p className="text-emerald-300/70 text-xs text-hindi">{question.explanationHindi}</p>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default ScienceQuiz;
