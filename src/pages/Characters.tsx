import { useEffect, useState } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { getCharacters } from '../api/characters';
import { CharacterList } from '../components/CharacterList';
import type { Character, Info } from '../types/api';

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

type ListState =
  | { key: string; status: 'success'; results: Character[]; info: Info }
  | { key: string; status: 'error'; error: string };

export function Characters() {
  const [searchParams] = useSearchParams();
  const page = parsePage(searchParams.get('page'));
  const search = searchParams.get('search')?.trim() ?? '';
  const requestKey = `${String(page)}|${search}`;

  const [state, setState] = useState<ListState | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void getCharacters({ page, name: search, signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) {
        return;
      }
      if (result.ok) {
        setState({
          key: requestKey,
          status: 'success',
          results: result.data.results,
          info: result.data.info,
        });
      } else {
        setState({ key: requestKey, status: 'error', error: result.error });
      }
    });

    return () => controller.abort();
  }, [page, search, requestKey]);

  const current = state?.key === requestKey ? state : null;
  const query = searchParams.toString();

  return (
    <section>
      <h1>Characters</h1>
      {current === null && <output>Загрузка...</output>}
      {current?.status === 'error' && <p role="alert">{current.error}</p>}
      {current?.status === 'success' && (
        <>
          <p>
            Страница {page} из {current.info.pages}
          </p>
          <CharacterList characters={current.results} query={query} />
        </>
      )}
      <Outlet />
    </section>
  );
}
