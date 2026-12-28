import { ThemeToggle } from './ThemeToggle';
import { CartButton } from './CartButton';

type HeaderProps = {
  onCartClick: () => void;
};

export function Header({ onCartClick }: HeaderProps) {
  return (
    <header>
      <ThemeToggle />
      <CartButton onClick={onCartClick} />
    </header>
  );
}
