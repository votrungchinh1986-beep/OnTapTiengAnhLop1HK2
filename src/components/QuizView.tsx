import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from '../utils/cn';
import { DEMO_QUESTIONS } from '../constants';
import type { Unit, Question } from '../types';

interface QuizViewProps {
  unit: Unit;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const QuizView = ({ unit, onComplete, onBack }: QuizViewProps) => {
  const questions: Question[] = useMemo(() => DEMO_QUESTIONS.filter(q => q.unitId === unit.id), [unit.id]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isShowingFeedback, setIsShowingFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);

  const question = questions[currentIdx];

  const handleAnswer = (optionId: string) => {
    if (isShowingFeedback) return;

    const isCorrect = optionId === question.correctAnswer;
    setLastCorrect(isCorrect);
    setAnswers(prev => ({ ...prev, [question.id]: optionId }));
    setIsShowingFeedback(true);

    if (isCorrect) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff8fb1', '#ffcce1', '#ffebf3']
      });
    }

    setTimeout(() => {
      setIsShowingFeedback(false);
      setLastCorrect(null);
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        const correctCount = Object.keys(answers).filter(id => {
          const q = questions.find(q => q.id === id);
          return q?.correctAnswer === answers[id];
        }).length + (isCorrect ? 1 : 0);

        onComplete(Math.round((correctCount / questions.length) * 100));
      }
    }, 3500); // Extended from 2000 to 3500 to allow reading the explanation
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-300">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="pastel-button-secondary py-2 px-4 shadow-none" aria-label="Thoát bài kiểm tra">
          <ArrowLeft className="w-4 h-4" />
          Thoát
        </button>
        <div
          className="flex-1 mx-8 h-3 bg-secondary/30 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(((currentIdx) / questions.length) * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Tiến độ: câu ${currentIdx + 1} trên ${questions.length}`}
        >
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx) / questions.length) * 100}%` }}
          />
        </div>
        <span className="font-bold text-primary">{currentIdx + 1}/{questions.length}</span>
      </div>

      <div className="space-y-6">
        <div
          className="text-center p-6 bg-white rounded-3xl border-2 border-secondary/20 shadow-sm relative overflow-hidden"
          role="form"
          aria-label={`Câu hỏi ${currentIdx + 1}: ${question.prompt}`}
        >
          <h2 className="text-2xl font-bold text-zinc-800">{question.prompt}</h2>
          {question.content && (
            <img
              src={question.content}
              className="mt-6 mx-auto h-48 object-contain rounded-2xl shadow-lg border-4 border-accent"
              alt={`Hình ảnh cho câu hỏi: ${question.prompt}`}
              loading="lazy"
            />
          )}
          {isShowingFeedback && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn(
                "absolute inset-0 flex flex-col items-center justify-center backdrop-blur-sm z-10 p-6",
                lastCorrect ? "bg-green-500/20" : "bg-red-500/20"
              )}
              role="status"
              aria-live="polite"
            >
              {lastCorrect ? (
                <>
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" aria-hidden="true" />
                  <p className="font-black text-green-600 text-xl uppercase tracking-widest">✓ Tuyệt vời!</p>
                </>
              ) : (
                <>
                  <XCircle className="w-16 h-16 text-red-500 mb-2" aria-hidden="true" />
                  <p className="font-black text-red-600 text-xl uppercase tracking-widest">✗ Tiếc quá!</p>
                </>
              )}
              {/* BUG FIX: Display explanation after answering */}
              <div className="mt-3 bg-white/90 rounded-2xl p-4 max-w-md shadow-lg">
                <p className="text-sm font-medium text-zinc-700 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="radiogroup" aria-label="Các đáp án">
          {question.options.map((opt) => {
            const isSelected = answers[question.id] === opt.id;
            const isCorrectOption = opt.id === question.correctAnswer;
            const showResult = isShowingFeedback || answers[question.id] !== undefined;

            return (
              <button
                key={opt.id}
                onClick={() => handleAnswer(opt.id)}
                disabled={isShowingFeedback}
                aria-pressed={isSelected}
                aria-label={`Đáp án: ${opt.text}${showResult && isSelected ? (isCorrectOption ? ' - Đúng' : ' - Sai') : ''}`}
                className={cn(
                  "pastel-card p-6 text-xl font-bold flex items-center justify-center gap-3 border-none",
                  "hover:scale-[1.02] active:scale-[0.98] focus:ring-4 focus:ring-primary/20",
                  "disabled:cursor-not-allowed",
                  isSelected
                    ? (isCorrectOption ? "bg-green-500 text-white" : "bg-red-500 text-white")
                    : (isShowingFeedback && isCorrectOption ? "bg-green-100 text-green-800 ring-2 ring-green-400" : "bg-white text-zinc-700 shadow-md")
                )}
              >
                {opt.text}
                {/* A11y FIX: Show icons alongside colors */}
                {isShowingFeedback && isCorrectOption && (
                  <span aria-label="Đúng" className="ml-2">
                    <CheckCircle2 className="w-6 h-6 inline" />
                  </span>
                )}
                {isShowingFeedback && isSelected && !isCorrectOption && (
                  <span aria-label="Sai" className="ml-2">
                    <XCircle className="w-6 h-6 inline" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizView;
