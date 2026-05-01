import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Volume2,
  CreditCard as FlashcardIcon,
} from 'lucide-react';
import Swal from 'sweetalert2';

import { SYLLABUS } from './constants';
import type { AppState, Progress } from './types';
import { initGemini } from './services/geminiService';

// Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import FlashcardView from './components/FlashcardView';
import QuizView from './components/QuizView';
import AITutorPanel from './components/AITutorPanel';
import Settings from './components/Settings';
import ApiKeyModal from './components/ApiKeyModal';

// --- Main App Logic ---

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('bao_an_english_state');
    if (saved) return JSON.parse(saved);
    return {
      profile: {
        name: 'Bảo An',
        class: '1A2',
        school: 'TH Trần Quốc Toản',
        streak: 0,
        lastStudyDate: '',
        totalPoints: 0,
        badges: []
      },
      progress: {},
      unitIndex: 0,
      view: 'dashboard',
    };
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(() => !!localStorage.getItem('gemini_api_key'));

  useEffect(() => {
    localStorage.setItem('bao_an_english_state', JSON.stringify(state));
  }, [state]);

  // Initialize Gemini if key exists
  useEffect(() => {
    const key = localStorage.getItem('gemini_api_key');
    if (key) {
      initGemini(key);
    }
  }, [hasApiKey]);

  const currentUnit = useMemo(() =>
    SYLLABUS.find(u => u.id === state.selectedUnitId) || null,
  [state.selectedUnitId]);

  const handleSelectUnit = (id: string) => {
    setState(prev => ({ ...prev, selectedUnitId: id, view: 'lesson' }));
    setIsSidebarOpen(false);
  };

  const handleUnitComplete = (score: number) => {
    const unitId = state.selectedUnitId!;
    const pointsGained = Math.round(score * 1.5);

    setState(prev => {
      const newProgress: Progress = {
        unitId,
        completed: true,
        score: Math.max(prev.progress[unitId]?.score || 0, score),
        attempts: (prev.progress[unitId]?.attempts || 0) + 1,
        lastAttemptDate: new Date().toISOString(),
      };

      const today = new Date().toLocaleDateString();
      let newStreak = prev.profile.streak;
      if (prev.profile.lastStudyDate !== today) {
        newStreak += 1;
      }

      const newPoints = prev.profile.totalPoints + pointsGained;
      const newBadges = [...prev.profile.badges];
      if (newPoints > 500 && !newBadges.includes('Siêu đầu bếp')) newBadges.push('Siêu đầu bếp');
      if (newPoints > 1000 && !newBadges.includes('Nhà thông thái')) newBadges.push('Nhà thông thái');

      return {
        ...prev,
        progress: { ...prev.progress, [unitId]: newProgress },
        profile: {
          ...prev.profile,
          totalPoints: newPoints,
          streak: newStreak,
          lastStudyDate: today,
          badges: newBadges
        },
        view: 'dashboard',
        selectedUnitId: undefined
      };
    });

    Swal.fire({
      title: 'Chúc mừng Bảo An!',
      text: `Con đã hoàn thành bài học và nhận được ${pointsGained} điểm thưởng!`,
      icon: 'success',
      confirmButtonColor: '#ff8fb1'
    });
  };

  const handleSaveApiKey = (apiKey: string) => {
    localStorage.setItem('gemini_api_key', apiKey);
    initGemini(apiKey);
    setHasApiKey(true);
  };

  const renderView = () => {
    switch (state.view) {
      case 'dashboard':
        return <Dashboard profile={state.profile} progress={state.progress} onStartUnit={handleSelectUnit} />;
      case 'lesson':
        if (!currentUnit) return null;
        return (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="pastel-card p-8 bg-gradient-to-r from-primary to-accent border-none text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                  {currentUnit.number > 0 ? `Unit ${currentUnit.number}` : 'Extra'}
                </div>
                <h2 className="text-4xl font-black">{currentUnit.title}</h2>
                <p className="opacity-90 max-w-md font-medium">{currentUnit.description}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setState(prev => ({ ...prev, view: 'flashcards' }))}
                  className="pastel-button bg-white text-primary hover:scale-105 active:scale-95 shadow-lg"
                  aria-label="Mở Flashcards"
                >
                  <FlashcardIcon className="w-5 h-5" />
                  Flashcards
                </button>
                <button
                  onClick={() => setState(prev => ({ ...prev, view: 'quiz' }))}
                  className="pastel-button-primary bg-zinc-900 border-none shadow-xl"
                  aria-label="Bắt đầu kiểm tra"
                >
                  <Sparkles className="w-5 h-5" />
                  Làm kiểm tra
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentUnit.vocabulary.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="pastel-card group"
                >
                  <div className="aspect-square bg-white relative overflow-hidden flex items-center justify-center p-4">
                    <img src={v.imageUrl} alt={`Hình ảnh minh họa: ${v.word} - ${v.meaning}`} className="w-full h-full object-contain group-hover:scale-110 transition-transform" loading="lazy" />
                  </div>
                  <div className="p-4 bg-accent/30 text-center space-y-1">
                    <p className="font-bold text-primary text-xl tracking-tight">{v.word}</p>
                    <p className="text-xs text-zinc-500 font-medium">{v.meaning}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pastel-card p-6 border-dashed bg-white">
              <h3 className="font-bold text-zinc-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Mẫu câu hôm nay
              </h3>
              <div className="space-y-4">
                {currentUnit.sentences.map((s, idx) => (
                  <div key={idx} className="bg-accent/40 p-5 rounded-2xl border-2 border-primary/10 flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold text-primary tracking-tight">"{s.english}"</p>
                      <p className="text-sm text-zinc-500 mt-1">➡ {s.vietnamese}</p>
                    </div>
                    <button
                      onClick={() => {
                        const ut = new SpeechSynthesisUtterance(s.english);
                        ut.lang = 'en-US';
                        window.speechSynthesis.speak(ut);
                      }}
                      className="p-3 bg-white text-primary rounded-xl hover:bg-primary hover:text-white shadow-sm transition-all"
                      aria-label={`Nghe phát âm: ${s.english}`}
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'flashcards':
        return currentUnit && <FlashcardView unit={currentUnit} onBack={() => setState(prev => ({ ...prev, view: 'lesson' }))} />;
      case 'quiz':
        return currentUnit && <QuizView unit={currentUnit} onBack={() => setState(prev => ({ ...prev, view: 'lesson' }))} onComplete={handleUnitComplete} />;
      case 'tutor':
        return <AITutorPanel profile={state.profile} />;
      case 'settings':
        return <Settings profile={state.profile} onSave={(p, k) => {
          handleSaveApiKey(k);
          setState(prev => ({ ...prev, profile: p, view: 'dashboard' }));
        }} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Mandatory API Key Modal */}
      {!hasApiKey && (
        <ApiKeyModal onSave={handleSaveApiKey} />
      )}

      <Header
        profile={state.profile}
        onToggleMenu={() => setIsSidebarOpen(!isSidebarOpen)}
        onViewChange={(v) => setState(prev => ({ ...prev, view: v as AppState['view'], selectedUnitId: undefined }))}
        hasApiKey={hasApiKey}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          currentUnitId={state.selectedUnitId}
          onSelectUnit={handleSelectUnit}
          onViewChange={(v) => setState(prev => ({ ...prev, view: v as AppState['view'], selectedUnitId: undefined }))}
          progress={state.progress}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={state.view + (state.selectedUnitId || '')}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>

          {/* Background Decorative Elements */}
          <div className="fixed bottom-0 right-0 p-8 pointer-events-none opacity-20 hidden lg:block" aria-hidden="true">
            <Sparkles className="w-32 h-32 text-primary animate-pulse" />
          </div>
        </main>
      </div>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
