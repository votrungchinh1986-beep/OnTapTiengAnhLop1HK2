
export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  IMAGE_MATCHING = 'image_matching',
  DRAG_DROP = 'drag_drop',
  PRONUNCIATION = 'pronunciation',
}

export interface Option {
  id: string;
  text: string;
  imageUrl?: string;
}

export interface Question {
  id: string;
  unitId: string;
  type: QuestionType;
  prompt: string;
  content?: string;
  options: Option[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  description: string;
  vocabulary: { word: string; meaning: string; imageUrl: string; audioUrl?: string }[];
  sentences: { english: string; vietnamese: string; audioUrl?: string }[];
  icon: string;
}

export interface Progress {
  unitId: string;
  completed: boolean;
  score: number;
  attempts: number;
  lastAttemptDate: string;
}

export interface UserProfile {
  name: string;
  class: string;
  school: string;
  streak: number;
  lastStudyDate: string;
  totalPoints: number;
  badges: string[];
}

export interface AppState {
  profile: UserProfile;
  progress: Record<string, Progress>;
  unitIndex: number;
  view: 'dashboard' | 'lesson' | 'quiz' | 'tutor' | 'settings' | 'flashcards';
  selectedUnitId?: string;
}
