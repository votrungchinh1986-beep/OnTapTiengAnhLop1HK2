import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AI_MODELS, getSelectedModel, setSelectedModel } from '../geminiService';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: vi.fn((key: string) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('GeminiService', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  describe('AI_MODELS', () => {
    it('has at least 3 models defined', () => {
      expect(AI_MODELS.length).toBeGreaterThanOrEqual(3);
    });

    it('has exactly one default model', () => {
      const defaults = AI_MODELS.filter(m => m.isDefault);
      expect(defaults).toHaveLength(1);
    });

    it('default model is gemini-2.5-flash', () => {
      const defaultModel = AI_MODELS.find(m => m.isDefault);
      expect(defaultModel?.id).toBe('gemini-2.5-flash');
    });

    it('each model has required fields', () => {
      AI_MODELS.forEach(model => {
        expect(model.id).toBeTruthy();
        expect(model.name).toBeTruthy();
        expect(model.description).toBeTruthy();
        expect(typeof model.isDefault).toBe('boolean');
      });
    });
  });

  describe('getSelectedModel', () => {
    it('returns default model when nothing is stored', () => {
      const model = getSelectedModel();
      expect(model).toBe('gemini-2.5-flash');
    });

    it('returns stored model when set', () => {
      localStorageMock.setItem('gemini_selected_model', 'gemini-3-flash-preview');
      const model = getSelectedModel();
      expect(model).toBe('gemini-3-flash-preview');
    });
  });

  describe('setSelectedModel', () => {
    it('stores model in localStorage', () => {
      setSelectedModel('gemini-2.5-flash-lite');
      expect(localStorageMock.setItem).toHaveBeenCalledWith('gemini_selected_model', 'gemini-2.5-flash-lite');
    });
  });
});
