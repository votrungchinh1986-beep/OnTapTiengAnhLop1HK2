import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import QuizView from '../QuizView';
import { SYLLABUS, DEMO_QUESTIONS } from '../../constants';

// Mock motion/react to avoid animation issues in tests
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

const testUnit = SYLLABUS[0]; // Unit 9
const testQuestions = DEMO_QUESTIONS.filter(q => q.unitId === testUnit.id);

describe('QuizView', () => {
  const mockOnComplete = vi.fn();
  const mockOnBack = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the first question prompt', () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    expect(screen.getByText(testQuestions[0].prompt)).toBeInTheDocument();
  });

  it('renders all options for the question', () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    testQuestions[0].options.forEach(opt => {
      expect(screen.getByText(opt.text)).toBeInTheDocument();
    });
  });

  it('displays explanation after answering a question', async () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    // Click the first option (which may be correct or wrong)
    const firstOption = screen.getByText(testQuestions[0].options[0].text);
    fireEvent.click(firstOption);

    // The explanation should appear
    await waitFor(() => {
      expect(screen.getByText(testQuestions[0].explanation)).toBeInTheDocument();
    });
  });

  it('shows ✓ icon for correct answer (not just color)', async () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    // Find and click the correct answer
    const correctAnswer = testQuestions[0].correctAnswer;
    const correctOption = testQuestions[0].options.find(o => o.id === correctAnswer);
    if (correctOption) {
      const button = screen.getByText(correctOption.text);
      fireEvent.click(button);

      // Should show success indicator with text (not just color)
      await waitFor(() => {
        expect(screen.getByText('✓ Tuyệt vời!')).toBeInTheDocument();
      });
    }
  });

  it('shows ✗ icon for wrong answer (not just color)', async () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    // Find and click a wrong answer
    const correctAnswer = testQuestions[0].correctAnswer;
    const wrongOption = testQuestions[0].options.find(o => o.id !== correctAnswer);
    if (wrongOption) {
      const button = screen.getByText(wrongOption.text);
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('✗ Tiếc quá!')).toBeInTheDocument();
      });
    }
  });

  it('has aria-live region for feedback', () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    // Click any answer to trigger feedback
    const firstOption = screen.getByText(testQuestions[0].options[0].text);
    fireEvent.click(firstOption);

    const feedbackRegion = document.querySelector('[aria-live="polite"]');
    expect(feedbackRegion).toBeInTheDocument();
  });

  it('has radiogroup role on options container', () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
  });

  it('has progress bar with proper aria attributes', () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
  });

  it('back button calls onBack', () => {
    render(<QuizView unit={testUnit} onComplete={mockOnComplete} onBack={mockOnBack} />);

    const backButton = screen.getByLabelText('Thoát bài kiểm tra');
    fireEvent.click(backButton);

    expect(mockOnBack).toHaveBeenCalledOnce();
  });
});
