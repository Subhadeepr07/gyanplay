import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DndContext, closestCenter, DragOverlay, useDraggable, useDroppable } from '@dnd-kit/core';

// ── Draggable Token ──────────────────────────────────────────────────────────
const DraggableToken = ({ id, children, disabled }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id, disabled });
  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className="px-5 py-3 rounded-2xl font-bold text-xl text-white select-none touch-none"
      style={{
        background: 'linear-gradient(135deg, #7c3aed, #d946ef)',
        boxShadow: '0 4px 12px rgba(124,58,237,0.4)',
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
        opacity: isDragging ? 0.4 : 1,
        cursor: disabled ? 'default' : 'grab',
        zIndex: isDragging ? 100 : 1,
      }}
    >
      {children}
    </div>
  );
};

// ── Drop Target ──────────────────────────────────────────────────────────────
const DropTarget = ({ id, children, isOver }) => {
  const { setNodeRef, isOver: dndOver } = useDroppable({ id });
  const over = isOver || dndOver;
  return (
    <div
      ref={setNodeRef}
      className={`drag-target min-w-16 px-4 ${over ? 'over' : ''}`}
      style={{ minWidth: '80px', height: '52px' }}
    >
      {children || <span className="text-white/30 text-sm">놓기</span>}
    </div>
  );
};

// ── Drag Drop Puzzle ─────────────────────────────────────────────────────────
const DragDropPuzzle = ({ question, onAnswer, answered, selectedAnswer }) => {
  const [dropped, setDropped] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const handleDragEnd = useCallback(
    (event) => {
      const { over, active } = event;
      setActiveId(null);
      if (over && !answered) {
        setDropped(active.id);
        onAnswer(active.id);
      }
    },
    [answered, onAnswer]
  );

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={(e) => setActiveId(e.active.id)}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-6">
        {/* Question with drop zone */}
        <div className="glass rounded-2xl p-4">
          <p className="text-white font-bold text-xl text-center mb-4">{question.content}</p>
          {question.contentHindi && (
            <p className="text-white/60 text-center text-hindi text-sm mb-4">{question.contentHindi}</p>
          )}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-white text-lg">उत्तर:</span>
            <DropTarget id="answer-zone">
              {dropped && (
                <span className="text-white font-bold text-xl px-2">
                  {question.options?.find((o) => o.id === dropped)?.text || dropped}
                </span>
              )}
            </DropTarget>
          </div>
        </div>

        {/* Draggable tokens */}
        <div className="flex flex-wrap gap-3 justify-center">
          {(question.options || []).map((opt) => (
            <DraggableToken
              key={opt.id}
              id={opt.id}
              disabled={answered || dropped === opt.id}
            >
              {opt.text}
            </DraggableToken>
          ))}
        </div>
      </div>

      <DragOverlay>
        {activeId && (
          <div className="px-5 py-3 rounded-2xl font-bold text-xl text-white select-none"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #d946ef)', boxShadow: '0 8px 24px rgba(124,58,237,0.6)', opacity: 0.9 }}>
            {question.options?.find((o) => o.id === activeId)?.text || activeId}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
};

// ── Fill in the Blank ─────────────────────────────────────────────────────────
const FillInBlank = ({ question, onAnswer, answered, selectedAnswer }) => {
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (!input.trim() || answered) return;
    onAnswer(input.trim().toUpperCase());
  };

  const isCorrect = answered && selectedAnswer?.toUpperCase() === question.correctAnswer?.toUpperCase();
  const isWrong = answered && !isCorrect;

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-5 text-center">
        <p className="text-white font-bold text-xl mb-2">{question.content}</p>
        {question.contentHindi && (
          <p className="text-white/60 text-hindi text-sm">{question.contentHindi}</p>
        )}
      </div>

      {/* MCQ options if provided */}
      {question.options && question.options.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {question.options.map((opt) => {
            const isSelected = selectedAnswer === opt.id;
            const correct = answered && opt.id === question.correctAnswer;
            const wrong = answered && isSelected && !correct;
            return (
              <button
                key={opt.id}
                id={`fill-option-${opt.id}`}
                onClick={() => !answered && onAnswer(opt.id)}
                className={`answer-option text-center ${correct ? 'correct' : wrong ? 'wrong' : isSelected ? 'selected' : ''}`}
                disabled={answered}
              >
                <span className="text-white">{opt.text}</span>
                {opt.textHindi && <span className="block text-white/60 text-xs text-hindi">{opt.textHindi}</span>}
              </button>
            );
          })}
        </div>
      ) : (
        // Free text input
        <div className="space-y-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            disabled={answered}
            placeholder="यहाँ उत्तर लिखो..."
            className={`w-full p-4 rounded-2xl text-xl font-bold text-center ${
              answered
                ? isCorrect
                  ? 'bg-green-500/20 border-green-500 border-2 text-green-300'
                  : 'bg-red-500/20 border-red-500 border-2 text-red-300'
                : 'bg-white/10 border-white/20 border-2 text-white'
            }`}
            style={{ outline: 'none' }}
          />
          {!answered && (
            <button
              onClick={handleSubmit}
              disabled={!input.trim()}
              className="btn-primary w-full"
              id="fill-submit-btn"
            >
              ✅ उत्तर दो
            </button>
          )}
          {answered && (
            <div className={`text-center text-sm font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              सही उत्तर: {question.correctAnswer}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ── Main Maths Puzzle Component ───────────────────────────────────────────────
const MathsPuzzle = ({ question, onAnswer, answered, selectedAnswer }) => {
  if (question.type === 'drag-drop') {
    return <DragDropPuzzle question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
  }
  return <FillInBlank question={question} onAnswer={onAnswer} answered={answered} selectedAnswer={selectedAnswer} />;
};

export default MathsPuzzle;
