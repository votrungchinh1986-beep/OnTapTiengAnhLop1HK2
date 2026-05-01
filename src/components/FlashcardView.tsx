import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
} from 'lucide-react';
import type { Unit } from '../types';

interface FlashcardViewProps {
  unit: Unit;
  onBack: () => void;
}

const FlashcardView = ({ unit, onBack }: FlashcardViewProps) => {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const current = unit.vocabulary[index];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % unit.vocabulary.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + unit.vocabulary.length) % unit.vocabulary.length);
    }, 150);
  };

  const speak = (text: string) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="pastel-button-secondary py-2 px-4" aria-label="Quay lại bài học">
          <ArrowLeft className="w-4 h-4" />
          Quay lại
        </button>
        <span className="font-bold text-primary" aria-label={`Thẻ ${index + 1} trên ${unit.vocabulary.length}`}>
          {index + 1} / {unit.vocabulary.length}
        </span>
      </div>

      <div className="perspective-1000 h-96 relative group" aria-label={`Thẻ từ vựng: ${current.word}`}>
        <motion.div
          className="w-full h-full cursor-pointer relative preserve-3d"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', damping: 15 }}
          onClick={() => setIsFlipped(!isFlipped)}
          role="button"
          tabIndex={0}
          aria-label={isFlipped ? `Nghĩa: ${current.meaning}. Nhấn để xem hình ảnh` : `Từ: ${current.word}. Nhấn để xem nghĩa`}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsFlipped(!isFlipped); } }}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 pastel-card bg-white border-4 border-primary/20">
            <img
              src={current.imageUrl}
              alt={`Hình ảnh minh họa cho từ ${current.word}`}
              className="w-48 h-48 object-contain mb-6 rounded-2xl"
              loading="lazy"
            />
            <h3 className="text-5xl font-black text-primary tracking-tight">{current.word}</h3>
            <button
              onClick={(e) => { e.stopPropagation(); speak(current.word); }}
              className="mt-4 p-3 bg-accent text-primary rounded-full hover:bg-primary hover:text-white transition-colors"
              aria-label={`Nghe phát âm từ ${current.word}`}
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 pastel-card bg-primary text-white border-none">
            <h3 className="text-4xl font-bold mb-4">{current.meaning}</h3>
            <div className="bg-white/20 p-6 rounded-2xl w-full text-center">
              <p className="italic text-lg">"{current.word}" có nghĩa là:</p>
              <p className="text-2xl font-black mt-2 uppercase">{current.meaning}</p>
            </div>
            <p className="mt-8 text-sm opacity-80">Nhấn vào thẻ để quay lại hình ảnh</p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button onClick={handlePrev} className="pastel-button-secondary w-14 h-14 rounded-full p-0" aria-label="Thẻ trước">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button onClick={handleNext} className="pastel-button-primary w-20 h-20 rounded-full p-0 shadow-xl" aria-label="Thẻ tiếp theo">
          <ArrowRight className="w-8 h-8" />
        </button>
      </div>

      <div className="bg-white/50 p-6 rounded-3xl border border-primary/10 text-center">
        <p className="text-sm text-zinc-500 italic">Mẹo nhỏ cho Bảo An: Hãy lắng nghe âm thanh và lặp lại thật to theo cô giáo nhé!</p>
      </div>
    </div>
  );
};

export default FlashcardView;
