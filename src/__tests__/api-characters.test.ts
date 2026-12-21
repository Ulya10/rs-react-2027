import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCharacter, getCharacters } from '../api/characters';
import type { Character, CharactersResponse } from '../types/api';

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/1' },
  location: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/20' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

const listResponse: CharactersResponse = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character?page=2',
    prev: null,
  },
  results: [character],
};

function mockFetchReturning(body: unknown, status = 200) {
  const fetchMock = vi.fn<typeof fetch>();
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCharacters — query building', () => {
  it('requests the page with the search name and returns the data', async () => {
    const fetchMock = mockFetchReturning(listResponse);
    const controller = new AbortController();

    const result = await getCharacters({ page: 2, name: ' rick ', signal: controller.signal });

    expect(result).toEqual({ ok: true, data: listResponse });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=rick',
      { signal: controller.signal },
    );
  });

  it('omits the name parameter when the search is empty', async () => {
    const fetchMock = mockFetchReturning(listResponse);

    await getCharacters({ page: 1, name: '   ' });

    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character?page=1', {
      signal: undefined,
    });
  });
});

describe('getCharacters — errors', () => {
  it('reports a 404 as not found', async () => {
    mockFetchReturning({ error: 'There is nothing here' }, 404);

    const result = await getCharacters({ page: 1, name: 'zzz' });

    expect(result).toEqual({ ok: false, error: 'Персонажи не найдены' });
  });

  it('reports other HTTP errors with the status code', async () => {
    mockFetchReturning({}, 500);

    const result = await getCharacters({ page: 1 });

    expect(result).toEqual({ ok: false, error: 'Не удалось загрузить данные (ошибка 500)' });
  });

  it('reports a network failure as a connection problem', async () => {
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new TypeError('Failed')));

    const result = await getCharacters({ page: 1 });

    expect(result).toEqual({
      ok: false,
      error: 'Не удалось подключиться к серверу. Проверьте подключение к сети.',
    });
  });

  it('reports an aborted request as cancelled', async () => {
    const controller = new AbortController();
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>().mockImplementation((_input, init) => {
        return new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        });
      }),
    );

    const pending = getCharacters({ page: 1, signal: controller.signal });
    controller.abort();

    expect(await pending).toEqual({ ok: false, error: 'Запрос отменён' });
  });
});

describe('getCharacter', () => {
  it('requests a single character by id', async () => {
    const fetchMock = mockFetchReturning(character);

    const result = await getCharacter('1');

    expect(result).toEqual({ ok: true, data: character });
    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/1', {
      signal: undefined,
    });
  });

  it('reports a missing character on 404', async () => {
    mockFetchReturning({ error: 'Not found' }, 404);

    const result = await getCharacter('9999');

    expect(result).toEqual({ ok: false, error: 'Персонаж не найден' });
  });
});
