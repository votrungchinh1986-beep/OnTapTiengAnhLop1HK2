import { useState } from 'react';
import {
  Settings as SettingsIcon,
  Eye,
  EyeOff,
  CheckCircle2,
  ExternalLink,
  Zap,
  Sparkles,
  Cpu,
} from 'lucide-react';
import Swal from 'sweetalert2';
import { cn } from '../utils/cn';
import { AI_MODELS, getSelectedModel, setSelectedModel } from '../services/geminiService';
import type { UserProfile } from '../types';

interface SettingsProps {
  profile: UserProfile;
  onSave: (profile: UserProfile, apiKey: string) => void;
}

const MODEL_ICONS: Record<string, typeof Zap> = {
  'gemini-2.5-flash': Zap,
  'gemini-3-flash-preview': Sparkles,
  'gemini-2.5-flash-lite': Cpu,
  'gemini-3-pro-preview': Sparkles,
  'gemini-2.5-pro': Sparkles,
};

const Settings = ({ profile, onSave }: SettingsProps) => {
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [showKey, setShowKey] = useState(false);
  const [name, setName] = useState(profile.name);
  const [selectedModelId, setSelectedModelId] = useState(getSelectedModel());

  const handleModelSelect = (modelId: string) => {
    setSelectedModelId(modelId);
    setSelectedModel(modelId);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-top-4 duration-300">
      <section className="pastel-card p-8 space-y-6">
        <h2 className="text-2xl font-black text-primary flex items-center gap-2">
          <SettingsIcon className="w-6 h-6" />
          Cài đặt ứng dụng
        </h2>

        <div className="space-y-4">
          <div>
            <label htmlFor="settings-name" className="block text-sm font-bold text-zinc-600 mb-2">Tên của con</label>
            <input
              id="settings-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-accent border-2 border-primary/10 rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div>
            <label htmlFor="settings-apikey" className="block text-sm font-bold text-zinc-600 mb-2">Gemini API Key</label>
            <div className="relative">
              <input
                id="settings-apikey"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Nhập API Key để dùng Gia sư AI..."
                className="w-full bg-accent border-2 border-primary/10 rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary outline-none pr-12"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-primary"
                aria-label={showKey ? 'Ẩn API key' : 'Hiện API key'}
              >
                {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-[10px] text-zinc-500 italic">* API Key được lưu an toàn trong máy của con.</p>
              <a
                href="https://aistudio.google.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-primary font-bold flex items-center gap-1 hover:underline"
              >
                Lấy API Key miễn phí
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            onSave({ ...profile, name }, apiKey);
            Swal.fire({
              title: 'Đã lưu!',
              text: 'Thông tin của con đã được cập nhật thành công.',
              icon: 'success',
              confirmButtonColor: '#ff8fb1'
            });
          }}
          className="pastel-button-primary w-full"
        >
          Lưu tất cả thay đổi
        </button>
      </section>

      {/* Model Selector - theo LỆNH.md */}
      <section className="pastel-card p-8 space-y-6">
        <h3 className="text-xl font-black text-zinc-800 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-primary" />
          Chọn Model AI
        </h3>
        <p className="text-sm text-zinc-500">Chọn model AI phù hợp. Hệ thống sẽ tự động chuyển sang model khác nếu gặp lỗi.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {AI_MODELS.map((model) => {
            const IconComponent = MODEL_ICONS[model.id] || Zap;
            const isSelected = selectedModelId === model.id;

            return (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model.id)}
                className={cn(
                  "p-4 rounded-2xl border-2 text-left transition-all hover:scale-[1.02]",
                  isSelected
                    ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                    : "border-secondary/30 bg-white hover:border-primary/30"
                )}
                aria-pressed={isSelected}
                aria-label={`Chọn model ${model.name}${model.isDefault ? ' (Mặc định)' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <IconComponent className={cn("w-5 h-5", isSelected ? "text-primary" : "text-zinc-400")} />
                    <span className="font-bold text-sm">{model.name}</span>
                  </div>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-primary" />}
                </div>
                <p className="text-[10px] text-zinc-500 mt-2">{model.description}</p>
                {model.isDefault && (
                  <span className="inline-block mt-2 text-[9px] font-bold uppercase tracking-widest bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                    Mặc định
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="pastel-card p-8 bg-zinc-900 border-none">
        <h3 className="text-white font-bold mb-4">Mẹo nhỏ học tốt</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-zinc-400 text-sm">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            Hãy học ít nhất 10 phút mỗi ngày để duy trì chuỗi Streak!
          </li>
          <li className="flex items-start gap-3 text-zinc-400 text-sm">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            Gặp từ nào khó, cứ hỏi Gia sư AI là sẽ hiểu ngay.
          </li>
          <li className="flex items-start gap-3 text-zinc-400 text-sm">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            Nhớ đeo tai nghe để nghe rõ phát âm bản ngữ nhé.
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Settings;
