import { Link } from 'react-router';
import type { Character } from '../types/api';

interface CharacterCardProps {
  character: Character;
  query: string;
}

export function CharacterCard({ character, query }: CharacterCardProps) {
  const to = `/characters/${String(character.id)}${query ? `?${query}` : ''}`;

  return (
    <li>
      <Link to={to}>
        <img src={character.image} alt={character.name} width={300} height={300} />
        <h2>{character.name}</h2>
        <p>
          {character.status} — {character.species}
        </p>
      </Link>
    </li>
  );
}
