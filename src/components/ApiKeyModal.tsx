import { useState } from 'react';
import {
  KeyRound,
  ExternalLink,
  Eye,
  EyeOff,
} from 'lucide-react';

interface ApiKeyModalProps {
  onSave: (apiKey: string) => void;
}

const ApiKeyModal = ({ onSave }: ApiKeyModalProps) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onSave(apiKey.trim());
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nhập API Key để sử dụng ứng dụng"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 space-y-6 animate-in zoom-in-95 duration-300">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <KeyRound className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-black text-zinc-800">Chào mừng Bảo An! 🎉</h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Để bắt đầu cuộc phiêu lưu tiếng Anh, con cần nhập <strong>API Key</strong> của Google Gemini.
            Nhờ ba mẹ giúp lấy key miễn phí nhé!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="modal-apikey" className="block text-sm font-bold text-zinc-600 mb-2">
              Gemini API Key
            </label>
            <div className="relative">
              <input
                id="modal-apikey"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Dán API Key vào đây..."
                className="w-full bg-accent border-2 border-primary/10 rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary outline-none pr-12"
                autoFocus
                required
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-primary"
                aria-label={showKey ? 'Ẩn API key' : 'Hiện API key'}
              >
                {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <a
            href="https://aistudio.google.com/api-keys"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm text-primary font-bold hover:underline py-2"
          >
            <ExternalLink className="w-4 h-4" />
            Lấy API Key miễn phí từ Google AI Studio
          </a>

          <button
            type="submit"
            disabled={!apiKey.trim()}
            className="pastel-button-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <KeyRound className="w-5 h-5" />
            Bắt đầu học ngay!
          </button>
        </form>

        <div className="text-center">
          <p className="text-[10px] text-zinc-400 italic">
            API Key chỉ lưu trong máy của con, không gửi đi đâu cả.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
