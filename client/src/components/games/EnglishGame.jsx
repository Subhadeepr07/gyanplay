import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

// ── Word Match Game ───────────────────────────────────────────────────────────
const WordMatch = ({ question, onAnswer, answered, selectedAnswer }) => {
  return (
    <div className="space-y-5">
      <div className="glass rounded-3xl p-5 text-center">
        <p className="text-white font-bold text-2xl mb-2">{question.content}</p>
        {question.contentHindi && (
          <p className="text-white/60 text-hindi text-sm">{question.contentHindi}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {(question.options || []).map((opt, i) => {
          const isSelected = selectedAnswer === opt.id;
          const isCorrect = answered && opt.id === question.correctAnswer;
          const isWrong = answered && isSelected && !isCorrect;

          return (
            <motion.button
              key={opt.id}
              id={`english-option-${opt.id}`}
              whileTap={!answered ? { scale: 0.95 } : {}}
              onClick={() => !answered && onAnswer(opt.id)}
              disabled={answered}
              className="p-5 rounded-2xl text-center font-bold text-lg transition-all duration-200"
              style={{
                background: isCorrect
                  ? 'rgba(16,185,129,0.25)'
                  : isWrong
                  ? 'rgba(239,68,68,0.25)'
                  : isSelected
                  ? 'rgba(99,102,241,0.25)'
                  : 'rgba(255,255,255,0.08)',
                border: `2px solid ${
                  isCorrect ? '#10b981' : isWrong ? '#ef4444' : isSelected ? '#6366f1' : 'rgba(255,255,255,0.12)'
                }`,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-white block">{opt.text}</span>
              {opt.textHindi && (
                <span className="text-white/60 text-xs text-hindi block mt-1">{opt.textHindi}</span>
              )}
              {isCorrect && <span className="block text-xl mt-1">✅</span>}
              {isWrong && <span className="block text-xl mt-1">❌</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

// ── Missing Letter Game ────────────────────────────────────────────────────────
const MissingLetter = ({ question, onAnswer, answered, selectedAnswer }) => {
  const [letters, setLetters] = useState([]);
  const [selected, setSelected] = useState([]);

  // Build letter boxes from question content (e.g., "B _ _ K")
  useEffect(() => {
    const parts = question.content.split(' ');
    const wordWithBlanks = parts.find((p) => p.includes('_')) || parts[0];
    setLetters(wordWithBlanks.split('').map((l, i) => ({ char: l, index: i, isBlank: l === '_' })));
  }, [question]);

  const handleLetterClick = useCallback(
    (letter) => {
      if (answered) return;
      const newSelected = [...selected, letter];
      setSelected(newSelected);

      // If filled all blanks, submit
      const blankCount = letters.filter((l) => l.isBlank).length;
      if (newSelected.length >= blankCount) {
        onAnswer(newSelected.join(''));
      }
    },
    [answered, letters, selected, onAnswer]
  );

  // If options provided, use MCQ style
  if (question.options && question.options.length > 0) {
    return <WordMatch question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
  }

  const letterBank = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').slice(0, 12);

  return (
    <div className="space-y-5">
      <div className="glass rounded-3xl p-5 text-center">
        <p className="text-white font-bold text-xl mb-4">{question.content}</p>
        <div className="flex justify-center gap-2 flex-wrap">
          {letters.map((l, i) =>
            l.isBlank ? (
              <div
                key={i}
                className="w-10 h-12 rounded-lg border-b-4 border-purple-400 flex items-end justify-center pb-1 bg-white/10"
              >
                <span className="text-purple-300 font-bold text-xl">
                  {selected[letters.filter((ll, ii) => ll.isBlank && ii <= i).length - 1] || '_'}
                </span>
              </div>
            ) : (
              <div key={i} className="w-10 h-12 flex items-center justify-center">
                <span className="text-white font-bold text-2xl">{l.char}</span>
              </div>
            )
          )}
        </div>
      </div>

      {!answered && (
        <div className="flex flex-wrap gap-2 justify-center">
          {letterBank.map((letter) => (
            <button
              key={letter}
              id={`letter-${letter}`}
              onClick={() => handleLetterClick(letter)}
              className="w-10 h-10 rounded-xl font-bold text-white text-lg"
              style={{ background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.2)' }}
            >
              {letter}
            </button>
          ))}
        </div>
      )}

      {answered && (
        <div className={`text-center font-bold ${selectedAnswer?.toUpperCase() === question.correctAnswer?.toUpperCase() ? 'text-green-400' : 'text-red-400'}`}>
          सही उत्तर: {question.correctAnswer}
        </div>
      )}
    </div>
  );
};

// ── English Game Main ─────────────────────────────────────────────────────────
const EnglishGame = ({ question, onAnswer, answered, selectedAnswer }) => {
  if (question.type === 'match') {
    return <WordMatch question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
  }
  return <MissingLetter question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
};

export default EnglishGame;
