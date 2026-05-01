import { useState } from 'react';
import {
  BrainCircuit,
  Sparkles,
} from 'lucide-react';
import Swal from 'sweetalert2';
import { cn } from '../utils/cn';
import { askTutor } from '../services/geminiService';
import type { UserProfile } from '../types';

interface AITutorPanelProps {
  profile: UserProfile;
}

const AITutorPanel = ({ profile }: AITutorPanelProps) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: `Chào Bảo An thân mến! Hôm nay có gì Bảo An cần hỏi gia sư không nè?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const response = await askTutor(userMsg, { profile });
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (err: any) {
      Swal.fire({
        title: 'Ôi hỏng rồi!',
        text: err.message,
        icon: 'error',
        confirmButtonColor: '#ff8fb1'
      });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto pastel-card bg-white">
      <div className="p-4 border-b-2 border-secondary/20 bg-accent/20 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-zinc-800">Gia sư AI Tiếng Anh</h3>
          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Đang trực tuyến</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4" aria-label="Lịch sử trò chuyện" role="log">
        {messages.map((m, idx) => (
          <div key={idx} className={cn(
            "flex w-full mb-2",
            m.role === 'user' ? "justify-end" : "justify-start"
          )}>
            <div className={cn(
              "max-w-[80%] p-4 rounded-3xl shadow-sm",
              m.role === 'user' ? "bg-primary text-white rounded-tr-none" : "bg-accent text-zinc-800 rounded-tl-none border-2 border-primary/10"
            )}>
              <p className="text-sm font-medium leading-relaxed">{m.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start" aria-label="Gia sư đang trả lời">
            <div className="bg-accent p-4 rounded-3xl rounded-tl-none border-2 border-primary/10 flex gap-1">
              <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t-2 border-secondary/20">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Hỏi gia sư gì đó đi nè..."
            className="flex-1 bg-accent border-2 border-primary/10 rounded-2xl px-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            aria-label="Nhập câu hỏi cho gia sư AI"
          />
          <button
            disabled={isTyping}
            onClick={sendMessage}
            className="pastel-button-primary py-3 px-6"
            aria-label="Gửi câu hỏi"
          >
            <Sparkles className="w-5 h-5" />
            Gửi
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutorPanel;
