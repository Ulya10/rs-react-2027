import { fireEvent, render, renderHook, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from '../components/ThemeToggle';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

beforeEach(() => {
  delete document.documentElement.dataset.theme;
});

describe('ThemeContext', () => {
  it('sets light theme by default and toggles it on click', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const button = screen.getByRole('button');

    expect(button).toHaveTextContent('🌙');
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(button);
    expect(button).toHaveTextContent('☀️');
    expect(document.documentElement.dataset.theme).toBe('dark');

    fireEvent.click(button);
    expect(button).toHaveTextContent('🌙');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('throws when useTheme is used outside ThemeProvider', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider',
    );

    errorSpy.mockRestore();
  });
});
