import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { getCharacters } from '../api/characters';
import type { ApiResult } from '../api/characters';
import type { Character, CharactersResponse } from '../types/api';

vi.mock('../api/characters', () => ({
  getCharacters: vi.fn(),
  getCharacter: vi.fn(),
}));

const getCharactersMock = vi.mocked(getCharacters);

function makeCharacter(id: number, name: string): Character {
  return {
    id,
    name,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/1' },
    location: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/20' },
    image: `https://rickandmortyapi.com/api/character/avatar/${String(id)}.jpeg`,
    episode: [],
    url: `https://rickandmortyapi.com/api/character/${String(id)}`,
    created: '2017-11-04T18:48:46.250Z',
  };
}

function success(results: Character[], pages = 1): ApiResult<CharactersResponse> {
  return {
    ok: true,
    data: {
      info: { count: results.length, pages, next: null, prev: null },
      results,
    },
  };
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  getCharactersMock.mockReset();
});

describe('Characters page', () => {
  it('shows a loading state and then the characters from the URL page and search', async () => {
    getCharactersMock.mockResolvedValue(success([makeCharacter(1, 'Rick Sanchez')], 42));

    renderAt('/characters?page=2&search=rick');

    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Страница 2 из 42')).toBeInTheDocument();
    expect(getCharactersMock).toHaveBeenCalledWith({
      page: 2,
      name: 'rick',
      signal: expect.any(AbortSignal),
    });
  });

  it('falls back to page 1 for an invalid page value', async () => {
    getCharactersMock.mockResolvedValue(success([makeCharacter(1, 'Rick Sanchez')]));

    renderAt('/characters?page=abc');

    await screen.findByRole('heading', { name: 'Rick Sanchez' });
    expect(getCharactersMock).toHaveBeenCalledWith({
      page: 1,
      name: '',
      signal: expect.any(AbortSignal),
    });
  });

  it('shows an error message when the request fails', async () => {
    getCharactersMock.mockResolvedValue({ ok: false, error: 'Персонажи не найдены' });

    renderAt('/characters?page=1');

    expect(await screen.findByRole('alert')).toHaveTextContent('Персонажи не найдены');
    expect(screen.queryByRole('heading', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
  });

  it('shows an empty state when there are no results', async () => {
    getCharactersMock.mockResolvedValue(success([]));

    renderAt('/characters?page=1');

    expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
  });
});

describe('Characters page — navigation and cleanup', () => {
  it('links each character to its detail page keeping page and search in the URL', async () => {
    getCharactersMock.mockResolvedValue(success([makeCharacter(7, 'Morty Smith')]));

    renderAt('/characters?page=2&search=morty');

    const link = await screen.findByRole('link', { name: /Morty Smith/u });
    expect(link).toHaveAttribute('href', '/characters/7?page=2&search=morty');
  });

  it('opens the detail route when a character is clicked', async () => {
    const user = userEvent.setup();
    getCharactersMock.mockResolvedValue(success([makeCharacter(1, 'Rick Sanchez')]));

    renderAt('/characters?page=1');

    await user.click(await screen.findByRole('link', { name: /Rick Sanchez/u }));

    expect(await screen.findByRole('heading', { name: 'CharacterDetail' })).toBeInTheDocument();
  });

  it('aborts the pending request on unmount', () => {
    getCharactersMock.mockReturnValue(new Promise<ApiResult<CharactersResponse>>(() => {}));

    const { unmount } = renderAt('/characters?page=1');
    const signal = getCharactersMock.mock.calls[0]?.[0].signal;

    expect(signal?.aborted).toBe(false);
    unmount();
    expect(signal?.aborted).toBe(true);
  });
});
