import { useMemo } from 'react';
import {
  Flame,
  Target,
  Trophy,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { SYLLABUS } from '../constants';
import type { UserProfile, Progress } from '../types';

interface DashboardProps {
  profile: UserProfile;
  progress: Record<string, Progress>;
  onStartUnit: (id: string) => void;
}

const Dashboard = ({ profile, progress, onStartUnit }: DashboardProps) => {
  const stats = useMemo(() => {
    const totalUnits = SYLLABUS.length;
    const completedUnits = Object.values(progress).filter(p => p.completed).length;
    const averageScore = Object.values(progress).length > 0
      ? Math.round(Object.values(progress).reduce((acc, p) => acc + p.score, 0) / Object.values(progress).length)
      : 0;

    return { totalUnits, completedUnits, averageScore };
  }, [progress]);

  const nextUnit = useMemo(() => {
    return SYLLABUS.find(u => !progress[u.id]?.completed) || SYLLABUS[0];
  }, [progress]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="relative overflow-hidden pastel-card bg-gradient-to-br from-primary/10 to-accent/50 p-8 border-none">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-primary">Chào Bảo An ơi! 👋</h2>
            <p className="text-zinc-600 max-w-md">Hôm nay chúng mình cùng khám phá những từ mới thật thú vị nhé. Bảo An sẵn sàng chưa?</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onStartUnit(nextUnit.id)}
                className="pastel-button-primary"
              >
                Tiếp tục học ngay
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/80 backdrop-blur p-4 rounded-2xl shadow-sm border border-white text-center">
              <Flame className="w-8 h-8 text-orange-400 mx-auto mb-1" />
              <p className="text-2xl font-black text-zinc-800">{profile.streak}</p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase">Ngày học</p>
            </div>
            <div className="bg-white/80 backdrop-blur p-4 rounded-2xl shadow-sm border border-white text-center">
              <Target className="w-8 h-8 text-primary mx-auto mb-1" />
              <p className="text-2xl font-black text-zinc-800">{stats.completedUnits}/{stats.totalUnits}</p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase">Bài đã xong</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-48 h-48 bg-secondary/20 rounded-full blur-2xl" aria-hidden="true" />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-zinc-800">Lộ trình của con</h3>
          <span className="text-sm font-medium text-primary">Xem tất cả</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SYLLABUS.slice(0, 4).map((unit) => (
            <div
              key={unit.id}
              onClick={() => onStartUnit(unit.id)}
              className="pastel-card hover:-translate-y-1 cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label={`Bài ${unit.title}${progress[unit.id]?.completed ? ' - Đã hoàn thành' : ''}`}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onStartUnit(unit.id); }}
            >
              <div className="aspect-video bg-accent/30 relative flex items-center justify-center overflow-hidden">
                <span className="text-5xl group-hover:scale-110 transition-transform duration-300" aria-hidden="true">{unit.icon}</span>
                {progress[unit.id]?.completed && (
                  <div className="absolute top-3 right-3 bg-primary text-white p-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-bold text-zinc-800 truncate">{unit.title}</h4>
                <p className="text-xs text-zinc-500 truncate">{unit.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] font-bold text-primary uppercase">{unit.vocabulary.length} từ vựng</span>
                  {progress[unit.id] && (
                    <span className="text-[10px] font-bold text-zinc-400">{progress[unit.id].score}đ</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-6 rounded-3xl border-2 border-secondary/10">
        <h3 className="text-xl font-bold text-zinc-800 mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-500" />
          Thành tích của Bảo An
        </h3>
        <div className="flex flex-wrap gap-4">
          {profile.badges.length > 0 ? profile.badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 bg-accent/30 p-4 rounded-2xl border-2 border-primary/10 w-24">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-xl shadow-lg shadow-primary/20">
                ⭐
              </div>
              <span className="text-[10px] font-bold text-primary uppercase text-center">{badge}</span>
            </div>
          )) : (
            <div className="w-full py-8 text-center bg-accent/20 rounded-2xl border-2 border-dashed border-primary/20">
              <p className="text-zinc-500 font-medium italic">Bảo An chưa có huy hiệu nào. Hãy học bài để nhận nhé!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
