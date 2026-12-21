import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { getCharacters } from '../api/characters';

vi.mock('../api/characters', () => ({
  getCharacters: vi.fn(),
  getCharacter: vi.fn(),
}));

const getCharactersMock = vi.mocked(getCharacters);

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  getCharactersMock.mockReset();
  getCharactersMock.mockResolvedValue({
    ok: true,
    data: {
      info: { count: 0, pages: 42, next: null, prev: null },
      results: [],
    },
  });
});

describe('routing', () => {
  it('redirects the root route to the characters list page 1', async () => {
    renderAt('/');

    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
    expect(getCharactersMock).toHaveBeenCalledWith({
      page: 1,
      name: '',
      signal: expect.any(AbortSignal),
    });
  });

  it('navigates to the About page via the nav link', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await user.click(screen.getByRole('link', { name: 'About' }));

    expect(await screen.findByRole('heading', { name: 'About page' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ulya10' })).toHaveAttribute(
      'href',
      'https://github.com/Ulya10',
    );
    expect(screen.getByRole('link', { name: 'RS School React course' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs/',
    );
  });

  it('returns to the list from the About page', async () => {
    const user = userEvent.setup();
    renderAt('/about');

    await user.click(screen.getByRole('link', { name: 'Назад на главную' }));

    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown route and links back to the app', async () => {
    const user = userEvent.setup();
    renderAt('/no-such-page');

    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
    expect(screen.getByText('Page not found')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Назад на главную' }));

    expect(await screen.findByRole('heading', { name: 'Characters' })).toBeInTheDocument();
  });
});
