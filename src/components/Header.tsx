import {
  BookOpen,
  Flame,
  Trophy,
  Settings as SettingsIcon,
  Menu,
  KeyRound,
} from 'lucide-react';
import { cn } from '../utils/cn';
import type { UserProfile } from '../types';

interface HeaderProps {
  profile: UserProfile;
  onToggleMenu: () => void;
  onViewChange: (view: string) => void;
  hasApiKey: boolean;
}

const Header = ({ profile, onToggleMenu, onViewChange, hasApiKey }: HeaderProps) => (
  <header className="sticky top-0 z-50 glass-morphism px-4 py-3 flex items-center justify-between border-b-2 border-secondary/20">
    <div className="flex items-center gap-3">
      <button
        onClick={onToggleMenu}
        className="p-2 hover:bg-accent rounded-xl lg:hidden"
        aria-label="Mở menu danh sách bài học"
      >
        <Menu className="w-6 h-6 text-primary" />
      </button>
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => onViewChange('dashboard')}
        role="button"
        tabIndex={0}
        aria-label="Về trang chủ"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onViewChange('dashboard'); }}
      >
        <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-primary leading-tight">Bảo An Adventure</h1>
          <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">English Journey</p>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-4">
      {!hasApiKey && (
        <button
          onClick={() => onViewChange('settings')}
          className="flex items-center gap-1.5 text-red-500 font-bold text-xs animate-pulse hover:text-red-600 transition-colors"
          aria-label="Thiết lập API key"
        >
          <KeyRound className="w-4 h-4" />
          <span className="hidden sm:inline">Lấy API key để sử dụng app</span>
          <span className="sm:hidden">API Key</span>
        </button>
      )}
      <div className="hidden sm:flex items-center gap-3 bg-accent/50 px-4 py-1.5 rounded-2xl border border-primary/10">
        <div className="flex items-center gap-1">
          <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
          <span className="font-bold text-sm">{profile.streak}</span>
        </div>
        <div className="w-px h-4 bg-primary/20" />
        <div className="flex items-center gap-1">
          <Trophy className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="font-bold text-sm">{profile.totalPoints}</span>
        </div>
      </div>
      <button
        onClick={() => onViewChange('settings')}
        className="p-2.5 hover:bg-accent rounded-xl transition-colors group"
        aria-label="Mở cài đặt"
      >
        <SettingsIcon className="w-5 h-5 text-zinc-400 group-hover:text-primary transition-colors" />
      </button>
    </div>
  </header>
);

export default Header;
