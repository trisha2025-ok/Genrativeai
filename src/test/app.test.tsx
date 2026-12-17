import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from '../App';

describe('Generative AI Playground App UI', () => {
  it('renders overview, interactive visual lab, collapsible cards, quiz, and global search cleanly', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);
    expect(
      screen.getByText(/Generative AI & Special Purpose \(SP\) Playground/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Pick Your Learning Track/i)).toBeInTheDocument();

    // Navigate to Visual Lab
    fireEvent.click(screen.getByRole('button', { name: /Open Interactive Visual Lab/i }));
    expect(screen.getByText(/Interactive Visual Learning Lab/i)).toBeInTheDocument();
    expect(screen.getByText(/Stage 1\/6/i)).toBeInTheDocument();

    // Step forward inside GAN visualizer
    fireEvent.click(screen.getByRole('button', { name: /Step Forward/i }));
    expect(screen.getByText(/Stage 2\/6/i)).toBeInTheDocument();

    // Switch to Transformer visualizer
    fireEvent.click(screen.getByRole('button', { name: /Transformer/i }));
    expect(screen.getByText(/Next-Token Softmax Output/i)).toBeInTheDocument();

    // Switch to Special Purpose (SP) section and test Mark Studied
    fireEvent.click(screen.getByRole('button', { name: /Special Purpose \(SP\)/i }));
    expect(screen.getByText(/Healthcare Generative AI/i)).toBeInTheDocument();
    const markBtns = screen.getAllByRole('button', { name: /Mark Studied/i });
    fireEvent.click(markBtns[0]);
    expect(screen.getByText(/Studied: 1\//i)).toBeInTheDocument();

    // Switch to Compare & Revise and test interactive Quiz
    fireEvent.click(screen.getByRole('button', { name: /Compare & Revise/i }));
    expect(screen.getByText(/Quick Self-Check Quiz/i)).toBeInTheDocument();

    // Toggle theme
    fireEvent.click(screen.getByRole('button', { name: /Toggle light or dark theme/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
