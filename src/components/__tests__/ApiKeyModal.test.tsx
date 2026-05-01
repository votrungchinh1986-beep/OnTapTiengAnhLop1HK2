import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ApiKeyModal from '../ApiKeyModal';

describe('ApiKeyModal', () => {
  const mockOnSave = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the modal with welcome message', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    expect(screen.getByText('Chào mừng Bảo An! 🎉')).toBeInTheDocument();
  });

  it('has aria-modal attribute', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  it('has a link to Google AI Studio', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const link = screen.getByText('Lấy API Key miễn phí từ Google AI Studio');
    expect(link).toHaveAttribute('href', 'https://aistudio.google.com/api-keys');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('submit button is disabled when input is empty', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const submitButton = screen.getByText('Bắt đầu học ngay!');
    expect(submitButton.closest('button')).toBeDisabled();
  });

  it('submit button is enabled when API key is entered', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const input = screen.getByPlaceholderText('Dán API Key vào đây...');
    fireEvent.change(input, { target: { value: 'test-api-key-123' } });

    const submitButton = screen.getByText('Bắt đầu học ngay!');
    expect(submitButton.closest('button')).not.toBeDisabled();
  });

  it('calls onSave with the API key when submitted', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const input = screen.getByPlaceholderText('Dán API Key vào đây...');
    fireEvent.change(input, { target: { value: 'my-secret-key' } });

    const form = screen.getByText('Bắt đầu học ngay!').closest('form');
    fireEvent.submit(form!);

    expect(mockOnSave).toHaveBeenCalledWith('my-secret-key');
  });

  it('toggle button shows/hides the API key', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const input = screen.getByPlaceholderText('Dán API Key vào đây...');
    expect(input).toHaveAttribute('type', 'password');

    const toggleButton = screen.getByLabelText('Hiện API key');
    fireEvent.click(toggleButton);

    expect(input).toHaveAttribute('type', 'text');
  });

  it('input is autofocused', () => {
    render(<ApiKeyModal onSave={mockOnSave} />);

    const input = screen.getByPlaceholderText('Dán API Key vào đây...');
    expect(input).toHaveFocus();
  });
});
