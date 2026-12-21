import type { Character, CharactersResponse } from '../types/api';

const BASE_URL = 'https://rickandmortyapi.com/api';

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

export interface GetCharactersParams {
  page: number;
  name?: string;
  signal?: AbortSignal;
}

async function request<T>(
  path: string,
  signal: AbortSignal | undefined,
  notFoundMessage: string,
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`${BASE_URL}${path}`, { signal });

    if (!response.ok) {
      if (response.status === 404) {
        return { ok: false, error: notFoundMessage };
      }
      return { ok: false, error: `Не удалось загрузить данные (ошибка ${response.status})` };
    }

    const data = (await response.json()) as T;
    return { ok: true, data };
  } catch {
    if (signal?.aborted) {
      return { ok: false, error: 'Запрос отменён' };
    }
    return { ok: false, error: 'Не удалось подключиться к серверу. Проверьте подключение к сети.' };
  }
}

export function getCharacters({
  page,
  name,
  signal,
}: GetCharactersParams): Promise<ApiResult<CharactersResponse>> {
  const params = new URLSearchParams({ page: String(page) });
  const trimmedName = name?.trim();
  if (trimmedName) {
    params.set('name', trimmedName);
  }
  return request<CharactersResponse>(
    `/character?${params.toString()}`,
    signal,
    'Персонажи не найдены',
  );
}

export function getCharacter(id: string, signal?: AbortSignal): Promise<ApiResult<Character>> {
  return request<Character>(`/character/${encodeURIComponent(id)}`, signal, 'Персонаж не найден');
}
