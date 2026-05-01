import { GoogleGenAI } from "@google/genai";

// --- Model Configuration (per LỆNH.md) ---

export interface AIModel {
  id: string;
  name: string;
  description: string;
  isDefault: boolean;
}

export const AI_MODELS: AIModel[] = [
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    description: 'Nhanh, ổn định. Phù hợp cho hầu hết tác vụ.',
    isDefault: true,
  },
  {
    id: 'gemini-3-flash-preview',
    name: 'Gemini 3 Flash Preview',
    description: 'Phiên bản mới nhất, nhanh và thông minh hơn.',
    isDefault: false,
  },
  {
    id: 'gemini-2.5-flash-lite',
    name: 'Gemini 2.5 Flash Lite',
    description: 'Nhẹ, tiết kiệm quota. Dùng khi hết quota model khác.',
    isDefault: false,
  },
];

// Fallback order per LỆNH.md
const MODEL_FALLBACK_ORDER = [
  'gemini-2.5-flash',
  'gemini-3-flash-preview',
  'gemini-2.5-flash-lite',
  'gemini-2.5-pro',
];

const SELECTED_MODEL_KEY = 'gemini_selected_model';

export const getSelectedModel = (): string => {
  return localStorage.getItem(SELECTED_MODEL_KEY) || AI_MODELS.find(m => m.isDefault)?.id || 'gemini-2.5-flash';
};

export const setSelectedModel = (modelId: string): void => {
  localStorage.setItem(SELECTED_MODEL_KEY, modelId);
};

// --- Gemini Client ---

let ai: GoogleGenAI | null = null;

export const initGemini = (apiKey: string) => {
  ai = new GoogleGenAI({ apiKey });
};

export const getGemini = () => {
  if (!ai) {
    const apiKey = localStorage.getItem('gemini_api_key');
    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    }
  }
  return ai;
};

// --- Tutor with Retry & Fallback ---

export const askTutor = async (prompt: string, context?: any): Promise<string> => {
  const gemini = getGemini();
  if (!gemini) throw new Error("Vui lòng thiết lập API Key trong phần Cài đặt.");

  const systemInstruction = `
    Bạn là một gia sư tiếng Anh vui tính, tận tâm dành cho học sinh lớp 1 tên là Võ Nhật Bảo An.
    Bạn đang giúp Bảo An học giáo trình Global Success.
    Hãy sử dụng ngôn ngữ đơn giản, khích lệ và hình ảnh biểu cảm (emoji).
    Luôn bắt đầu câu trả lời bằng "Chào Bảo An thân mến!" hoặc tương tự.
    Nếu Bảo An trả lời sai, hãy giải thích nhẹ nhàng và cho ví dụ dễ hiểu.
    Nếu Bảo An trả lời đúng, hãy khen ngợi thật nhiều!
    Context: ${JSON.stringify(context || {})}
  `;

  // Build model order: selected model first, then fallback order
  const selectedModel = getSelectedModel();
  const modelsToTry = [
    selectedModel,
    ...MODEL_FALLBACK_ORDER.filter(m => m !== selectedModel),
  ];

  let lastError: Error | null = null;

  for (const modelId of modelsToTry) {
    try {
      const response = await gemini.models.generateContent({
        model: modelId,
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return response.text || 'Gia sư không có câu trả lời phù hợp. Bảo An thử hỏi lại nhé!';
    } catch (error: any) {
      console.warn(`[Gemini] Model ${modelId} failed:`, error.message);
      lastError = error;

      // If it's a rate limit or quota error, try next model
      if (error.message?.includes("429") || error.message?.includes("quota") || error.message?.includes("RESOURCE_EXHAUSTED")) {
        console.log(`[Gemini] Retrying with next model...`);
        continue;
      }

      // For other errors (e.g., model not found), also try next
      if (error.message?.includes("404") || error.message?.includes("not found")) {
        console.log(`[Gemini] Model ${modelId} not available, trying next...`);
        continue;
      }

      // For network errors, try next model
      if (error.message?.includes("fetch") || error.message?.includes("network")) {
        continue;
      }

      // For auth errors, don't retry — the key is wrong
      if (error.message?.includes("401") || error.message?.includes("403") || error.message?.includes("API_KEY_INVALID")) {
        throw new Error("API Key không hợp lệ. Vui lòng kiểm tra lại trong phần Cài đặt.");
      }

      // Unknown error, try next model
      continue;
    }
  }

  // All models failed
  if (lastError?.message?.includes("429") || lastError?.message?.includes("quota")) {
    throw new Error(
      "Tất cả model AI đều đang quá tải hoặc hết quota. " +
      "Bảo An có thể: (1) Dùng API key của gmail khác, hoặc (2) Đợi đến ngày mai để dùng tiếp nhé!"
    );
  }

  throw lastError || new Error("Không thể kết nối đến AI. Vui lòng thử lại sau.");
};
