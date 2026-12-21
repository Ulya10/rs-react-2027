import type { Character } from '../types/api';
import { CharacterCard } from './CharacterCard';

interface CharacterListProps {
  characters: Character[];
  query: string;
}

export function CharacterList({ characters, query }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>Ничего не найдено</p>;
  }

  return (
    <ul>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} query={query} />
      ))}
    </ul>
  );
}
