import {
  LayoutDashboard,
  BrainCircuit,
  CheckCircle2,
  X,
} from 'lucide-react';
import { cn } from '../utils/cn';
import { SYLLABUS } from '../constants';
import type { Progress } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentUnitId?: string;
  onSelectUnit: (id: string) => void;
  onViewChange: (view: string) => void;
  progress: Record<string, Progress>;
}

const Sidebar = ({ isOpen, onClose, currentUnitId, onSelectUnit, onViewChange, progress }: SidebarProps) => (
  <aside
    className={cn(
      "fixed inset-y-0 left-0 z-40 w-72 bg-white border-r-2 border-secondary/10 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:block",
      !isOpen && "-translate-x-full"
    )}
    aria-label="Sidebar danh sách bài học"
  >
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center justify-between lg:hidden">
        <span className="font-bold text-primary">Danh sách bài học</span>
        <button onClick={onClose} className="p-2 hover:bg-accent rounded-lg" aria-label="Đóng menu">
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-2" aria-label="Điều hướng bài học">
        <button
          onClick={() => { onViewChange('dashboard'); onClose(); }}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all",
            "hover:bg-accent text-zinc-600 hover:text-primary"
          )}
        >
          <LayoutDashboard className="w-5 h-5" />
          Bảng điều khiển
        </button>

        <div className="pt-4 pb-2 px-4">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Global Success Lớp 1</p>
        </div>

        {SYLLABUS.map((unit) => {
          const isCompleted = progress[unit.id]?.completed;
          const isSelected = currentUnitId === unit.id;

          return (
            <button
              key={unit.id}
              onClick={() => { onSelectUnit(unit.id); onClose(); }}
              className={cn(
                "w-full flex flex-col gap-1 px-4 py-3 rounded-2xl transition-all group relative overflow-hidden",
                isSelected ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-accent text-zinc-600"
              )}
              aria-current={isSelected ? 'page' : undefined}
              aria-label={`${unit.title}${isCompleted ? ' - Đã hoàn thành' : ''}`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">{unit.icon}</span>
                  <span className="font-bold text-sm">{unit.title}</span>
                </div>
                {isCompleted && (
                  <CheckCircle2 className={cn("w-4 h-4", isSelected ? "text-white" : "text-primary")} aria-label="Đã hoàn thành" />
                )}
              </div>
              <div className="w-full bg-black/10 rounded-full h-1 mt-2" role="progressbar" aria-valuenow={isCompleted ? 100 : 0} aria-valuemin={0} aria-valuemax={100}>
                <div
                  className={cn("h-full rounded-full transition-all duration-500", isSelected ? "bg-white" : "bg-primary")}
                  style={{ width: isCompleted ? '100%' : '0%' }}
                />
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button
          onClick={() => { onViewChange('tutor'); onClose(); }}
          className="w-full pastel-button-secondary bg-accent/50 border-dashed"
        >
          <BrainCircuit className="w-5 h-5" />
          Gia sư AI
        </button>
      </div>
    </div>
  </aside>
);

export default Sidebar;
