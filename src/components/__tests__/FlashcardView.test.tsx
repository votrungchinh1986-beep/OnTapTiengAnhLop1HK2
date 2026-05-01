import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FlashcardView from '../FlashcardView';
import { SYLLABUS } from '../../constants';

// Mock motion/react
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, onClick, onKeyDown, role, tabIndex, ...props }: any) => (
      <div onClick={onClick} onKeyDown={onKeyDown} role={role} tabIndex={tabIndex} {...props}>
        {children}
      </div>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

const testUnit = SYLLABUS[0]; // Unit 9

describe('FlashcardView', () => {
  const mockOnBack = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the first vocabulary word', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    expect(screen.getByText(testUnit.vocabulary[0].word)).toBeInTheDocument();
  });

  it('speak button has aria-label', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    const speakButton = screen.getByLabelText(`Nghe phát âm từ ${testUnit.vocabulary[0].word}`);
    expect(speakButton).toBeInTheDocument();
  });

  it('prev button has aria-label', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    expect(screen.getByLabelText('Thẻ trước')).toBeInTheDocument();
  });

  it('next button has aria-label', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    expect(screen.getByLabelText('Thẻ tiếp theo')).toBeInTheDocument();
  });

  it('back button has aria-label and calls onBack', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    const backButton = screen.getByLabelText('Quay lại bài học');
    fireEvent.click(backButton);

    expect(mockOnBack).toHaveBeenCalledOnce();
  });

  it('displays card counter', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    expect(screen.getByText(`1 / ${testUnit.vocabulary.length}`)).toBeInTheDocument();
  });

  it('image has descriptive alt text', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    const img = screen.getByAlt(`Hình ảnh minh họa cho từ ${testUnit.vocabulary[0].word}`);
    expect(img).toBeInTheDocument();
  });

  it('flashcard has keyboard-accessible flip', () => {
    render(<FlashcardView unit={testUnit} onBack={mockOnBack} />);

    // The flashcard container should be focusable
    const card = screen.getByRole('button', { name: /Từ:/ });
    expect(card).toHaveAttribute('tabIndex', '0');
  });
});
